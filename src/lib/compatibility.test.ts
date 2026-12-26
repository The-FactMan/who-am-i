import { describe, expect, it } from "vitest";
import { rankCompatibility } from "./compatibility";
import { mbtiTypeSlugs } from "./mbti";

describe("rankCompatibility", () => {
  it("INFP의 연인 순위", () => {
    expect(rankCompatibility("infp", "lover")).toEqual({
      best: ["enfj", "entj", "enfp"],
      hardest: ["istp", "isfp", "istj"],
    });
  });

  it("INFP의 친구 순위", () => {
    expect(rankCompatibility("infp", "friend")).toEqual({
      best: ["infp", "intp", "enfp"],
      hardest: ["estj", "esfj", "istj"],
    });
  });

  it.each(["lover", "friend"] as const)(
    "%s: 어느 쪽에서 보아도 서로의 순위가 같다",
    (relation) => {
      for (const type of mbtiTypeSlugs) {
        const { best, hardest } = rankCompatibility(type, relation);
        best.forEach((other, index) =>
          expect(rankCompatibility(other, relation).best[index]).toBe(type),
        );
        hardest.forEach((other, index) =>
          expect(rankCompatibility(other, relation).hardest[index]).toBe(type),
        );
      }
    },
  );
});
