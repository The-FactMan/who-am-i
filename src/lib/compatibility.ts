import { mbtiTypeSlugs } from "./mbti";

export type Relation = "lover" | "friend";

const rankCount = 3;

/**
 * 두 유형의 궁합 점수. 과학적 근거가 있는 값이 아니라 재미로 정한 규칙이다.
 * 말이 통하는 정도로 보아 S/N이 같은 것을 가장 크게 친다. 연인은 E/I와 J/P가 달라 서로
 * 채워 주는 쪽을, 친구는 같아서 편하게 어울리는 쪽을 높게 본다.
 * 점수를 8, 4, 2, 1로 두어 글자 조합이 다르면 합도 달라진다. 그래서 동점이 없다.
 */
function scoreOf(type: string, other: string, relation: Relation): number {
  const isSame = (index: number) => type[index] === other[index];
  const perceptionAndJudgment = (isSame(1) ? 8 : 0) + (isSame(2) ? 1 : 0);
  return relation === "lover"
    ? perceptionAndJudgment + (isSame(0) ? 0 : 4) + (isSame(3) ? 0 : 2)
    : perceptionAndJudgment + (isSame(3) ? 4 : 0) + (isSame(0) ? 2 : 0);
}

/**
 * 잘 맞는 유형과 노력이 필요한 유형을 1위부터 3위까지 고른다. 유형은 모두 소문자다.
 * 자기 유형은 뺀다. 넣으면 친구 1위가 언제나 자기 유형이 된다.
 */
export function rankCompatibility(type: string, relation: Relation) {
  const ranked = mbtiTypeSlugs
    .filter((other) => other !== type)
    .sort((a, b) => scoreOf(type, b, relation) - scoreOf(type, a, relation));
  return {
    best: ranked.slice(0, rankCount),
    hardest: ranked.slice(-rankCount).reverse(),
  };
}
