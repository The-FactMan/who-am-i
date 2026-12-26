import { axes, type Preference } from "../data/mbti/preferences";
import { questions } from "../data/mbti/questions";

/** 문항마다 고른 성향을 받아 "INFP" 같은 네 글자 유형을 돌려준다. */
export function calculateMbtiType(answers: readonly Preference[]): string {
  if (answers.length !== questions.length) {
    throw new Error(
      `답변은 ${questions.length}개여야 하는데 ${answers.length}개를 받았습니다.`,
    );
  }

  const countOf = (preference: Preference) =>
    answers.filter((answer) => answer === preference).length;

  return axes
    .map(([first, second]) =>
      countOf(first) > countOf(second) ? first : second,
    )
    .join("");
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
