import { describe, expect, it } from "vitest";
import { axes, type Preference } from "../data/mbti/preferences";
import { questions } from "../data/mbti/questions";
import { typeDescriptions } from "../data/mbti/type-descriptions";
import { calculateMbtiType, mbtiTypeSlugs, parseMbtiType } from "./mbti";

/** 모든 문항에서 원하는 유형 쪽 답을 고른다. */
function answersFor(type: string): Preference[] {
  return questions.map((question) => {
    const option = question.options.find(({ preference }) =>
      type.includes(preference),
    );
    if (!option) throw new Error(`${question.id}에 ${type} 쪽 답이 없습니다.`);
    return option.preference;
  });
}

describe("문항", () => {
  it.each(axes)("%s/%s 기준은 문항이 3개다", (first, second) => {
    const matched = questions.filter(({ options }) => {
      const preferences = options.map(({ preference }) => preference);
      return preferences.includes(first) && preferences.includes(second);
    });
    expect(matched).toHaveLength(3);
  });
});

describe("유형별 설명", () => {
  it("16개 유형에 빠짐없이 있다", () => {
    expect(Object.keys(typeDescriptions).sort()).toEqual([...mbtiTypeSlugs].sort());
  });
});

describe("calculateMbtiType", () => {
  it("유형은 겹치지 않게 16개다", () => {
    expect(new Set(mbtiTypeSlugs).size).toBe(16);
  });

  it.each(mbtiTypeSlugs)("%s 쪽 답만 고르면 그 유형이 나온다", (slug) => {
    const type = slug.toUpperCase();
    expect(calculateMbtiType(answersFor(type))).toBe(type);
  });

  it.each([
    ["ESTJ", "INFP"],
    ["INFP", "ESTJ"],
  ])("2 대 1로 갈리면 더 많이 고른 %s가 나온다", (majority, minority) => {
    const answers = answersFor(majority);
    // 기준마다 한 문항만 반대쪽으로 바꾼다. 앞 네 문항은 기준이 모두 다르다.
    answers.splice(0, 4, ...answersFor(minority).slice(0, 4));
    expect(calculateMbtiType(answers)).toBe(majority);
  });

  it("답변이 모자라면 결과를 내지 않고 오류를 낸다", () => {
    expect(() => calculateMbtiType(answersFor("INFP").slice(1))).toThrow();
  });
});

describe("parseMbtiType", () => {
  it("유형을 성향 네 개로 나눈다", () => {
    expect(parseMbtiType("infp")).toEqual(["I", "N", "F", "P"]);
  });

  it.each(["abcd", "inf", "infpp", "nifp"])("없는 유형 %s는 null이다", (type) => {
    expect(parseMbtiType(type)).toBeNull();
  });
});
