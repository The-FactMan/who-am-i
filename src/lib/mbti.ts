import { axes, type Preference } from "../data/mbti/preferences";
import { extraQuestions, questions, type Question } from "../data/mbti/questions";

/**
 * 문항 하나에 고른 답. 화면의 왼쪽부터 순서대로다.
 * 0: 첫 번째 답에 매우, 1: 첫 번째 답에 조금, 2: 두 번째 답에 조금, 3: 두 번째 답에 매우
 */
export type Answer = 0 | 1 | 2 | 3;

// 첫 번째 답 쪽이 양수. 모두 홀수라서 문항이 홀수 개면 합이 0(동점)이 될 수 없다.
const scoreOf: Record<Answer, number> = { 0: 3, 1: 1, 2: -1, 3: -3 };
const maxScore = 3;

export type AxisResult = {
  first: Preference;
  second: Preference;
  firstPercent: number;
};

function axisResultsOf(
  askedQuestions: readonly Question[],
  answers: readonly Answer[],
): AxisResult[] {
  return axes.map(([first, second]) => {
    let score = 0;
    let questionCount = 0;
    for (const [index, { options }] of askedQuestions.entries()) {
      if (options[0].preference === first) score += scoreOf[answers[index]];
      else if (options[0].preference === second) score -= scoreOf[answers[index]];
      else continue;
      questionCount += 1;
    }
    // 전부 "매우"면 100%, 전부 "조금"이면 67%, 양쪽이 비슷하면 50% 근처가 된다.
    const limit = questionCount * maxScore;
    const firstPercent = Math.round(((score + limit) / (limit * 2)) * 100);
    return { first, second, firstPercent };
  });
}

// 기본 문항만으로 52:48이나 56:44가 나온 기준은 추가 문항을 묻는다.
// 답 한두 개로 글자가 바뀔 수 있어서다. 59:41부터는 묻지 않는다.
const extraPercent = { min: 44, max: 56 };

/** 이 답변에서 물어야 할 문항. 기본 문항을 마쳤으면 비슷하게 나온 기준의 추가 문항을 붙인다. */
export function questionsFor(answers: readonly Answer[]): readonly Question[] {
  if (answers.length < questions.length) return questions;

  const unclearPreferences = axisResultsOf(questions, answers)
    .filter(
      ({ firstPercent }) =>
        firstPercent >= extraPercent.min && firstPercent <= extraPercent.max,
    )
    .map(({ first }) => first);
  return [
    ...questions,
    ...extraQuestions.filter(({ options }) =>
      options.some(({ preference }) => unclearPreferences.includes(preference)),
    ),
  ];
}

/** 추가 문항까지 모두 답했는지 */
export function isTestFinished(answers: readonly Answer[]): boolean {
  return answers.length >= questions.length && answers.length === questionsFor(answers).length;
}

/**
 * 답 하나를 넣거나 바꾼다. 기본 문항의 답을 바꿔 물어볼 추가 문항이 달라지면,
 * 다른 문항의 답으로 읽히지 않게 추가 문항의 답을 지운다.
 */
export function changeAnswer(
  answers: readonly Answer[],
  index: number,
  answer: Answer,
): Answer[] {
  const nextAnswers = [...answers];
  nextAnswers[index] = answer;

  const idsOf = (list: readonly Question[]) => list.map(({ id }) => id).join();
  return idsOf(questionsFor(answers)) === idsOf(questionsFor(nextAnswers))
    ? nextAnswers
    : nextAnswers.slice(0, questions.length);
}

/** 모든 문항의 답으로 유형(예: "INFP")과 기준별 비율을 계산한다. */
export function calculateMbtiResult(answers: readonly Answer[]): {
  type: string;
  axisResults: AxisResult[];
} {
  const askedQuestions = questionsFor(answers);
  if (answers.length !== askedQuestions.length) {
    throw new Error(
      `답변은 ${askedQuestions.length}개여야 하는데 ${answers.length}개를 받았습니다.`,
    );
  }

  const axisResults = axisResultsOf(askedQuestions, answers);
  return {
    type: axisResults
      .map(({ first, second, firstPercent }) =>
        firstPercent > 50 ? first : second,
      )
      .join(""),
    axisResults,
  };
}

// 추가 문항까지 물은 13문항에서 51:49와 54:46이 이 범위에 든다. 그다음은 56:44이다.
const closePercent = { min: 45, max: 55 };

/** 비율이 거의 반반인 기준마다, 그 글자만 반대로 바꾼 유형을 찾는다. */
export function findCloseTypes({
  type,
  axisResults,
}: {
  type: string;
  axisResults: readonly AxisResult[];
}): { first: Preference; second: Preference; type: string }[] {
  return axisResults.flatMap(({ first, second, firstPercent }, index) => {
    if (firstPercent < closePercent.min || firstPercent > closePercent.max) return [];
    const opposite = type[index] === first ? second : first;
    return [{ first, second, type: type.slice(0, index) + opposite + type.slice(index + 1) }];
  });
}

/** 주소의 유형(예: "infp")을 성향 네 개로 나눈다. 없는 유형이면 null. */
export function parseMbtiType(type: string): Preference[] | null {
  if (type.length !== axes.length) return null;

  const preferences: Preference[] = [];
  for (const [index, axis] of axes.entries()) {
    const matched = axis.find(
      (preference) => preference.toLowerCase() === type[index],
    );
    if (!matched) return null;
    preferences.push(matched);
  }
  return preferences;
}

/** 결과 페이지를 미리 만들 때 쓰는 16개 유형의 주소 이름 */
export const mbtiTypeSlugs: string[] = axes.reduce<string[]>(
  (slugs, axis) =>
    slugs.flatMap((slug) =>
      axis.map((preference) => slug + preference.toLowerCase()),
    ),
  [""],
);
