import { axes, type Preference } from "../data/mbti/preferences";
import { questions } from "../data/mbti/questions";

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

/** 모든 문항의 답으로 유형(예: "INFP")과 기준별 비율을 계산한다. */
export function calculateMbtiResult(answers: readonly Answer[]): {
  type: string;
  axisResults: AxisResult[];
} {
  if (answers.length !== questions.length) {
    throw new Error(
      `답변은 ${questions.length}개여야 하는데 ${answers.length}개를 받았습니다.`,
    );
  }

  const axisResults = axes.map(([first, second]) => {
    let score = 0;
    let questionCount = 0;
    for (const [index, { options }] of questions.entries()) {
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

  return {
    type: axisResults
      .map(({ first, second, firstPercent }) =>
        firstPercent > 50 ? first : second,
      )
      .join(""),
    axisResults,
  };
}

// 기준마다 9문항이면 이 범위에 드는 값은 52:48뿐이다. 그다음은 56:44이다.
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
