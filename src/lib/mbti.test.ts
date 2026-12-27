import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { axes } from "../data/mbti/preferences";
import { extraQuestions, questions } from "../data/mbti/questions";
import { typeAnimals } from "../data/mbti/type-animals";
import { typeDescriptions } from "../data/mbti/type-descriptions";
import {
  calculateMbtiResult,
  changeAnswer,
  findCloseTypes,
  isTestFinished,
  mbtiTypeSlugs,
  parseMbtiType,
  questionsFor,
  type Answer,
} from "./mbti";

type Strength = "매우" | "조금";

/** 모든 문항에서 원하는 유형 쪽 답을 같은 세기로 고른다. */
function answersFor(
  type: string,
  strength: Strength,
  askedQuestions = questions,
): Answer[] {
  return askedQuestions.map(({ id, options }) => {
    const optionIndex = options.findIndex(({ preference }) =>
      type.includes(preference),
    );
    if (optionIndex === -1) throw new Error(`${id}에 ${type} 쪽 답이 없습니다.`);
    if (optionIndex === 0) return strength === "매우" ? 0 : 1;
    return strength === "매우" ? 3 : 2;
  });
}

/** 기준마다 앞의 count문항은 minority 답, 나머지는 majority 답으로 섞는다. */
function mixAnswers(minority: Answer[], majority: Answer[], count: number) {
  const usedCounts = new Map<number, number>();
  return questions.map(({ options }, index) => {
    const axisIndex = axes.findIndex((axis) =>
      axis.some((preference) => preference === options[0].preference),
    );
    const used = usedCounts.get(axisIndex) ?? 0;
    usedCounts.set(axisIndex, used + 1);
    return used < count ? minority[index] : majority[index];
  });
}

/** 기본 문항의 답에, 물어야 할 추가 문항의 답을 type 쪽 "조금"으로 붙인다. */
function addExtraAnswers(answers: Answer[], type: string) {
  const extras = questionsFor(answers).slice(questions.length);
  return [...answers, ...answersFor(type, "조금", extras)];
}

const percentsOf = (answers: Answer[]) =>
  calculateMbtiResult(answers).axisResults.map(({ firstPercent }) => firstPercent);

describe("문항", () => {
  it.each(axes)("%s/%s 기준은 문항이 9개다", (first, second) => {
    const matched = questions.filter(({ options }) => {
      const preferences = options.map(({ preference }) => preference);
      return preferences.includes(first) && preferences.includes(second);
    });
    expect(matched).toHaveLength(9);
  });

  it("문항 36개의 id와 질문이 겹치지 않는다", () => {
    expect(questions).toHaveLength(36);
    expect(new Set(questions.map(({ id }) => id)).size).toBe(36);
    expect(new Set(questions.map(({ text }) => text)).size).toBe(36);
  });

  it.each(axes)("%s/%s 추가 문항은 4개이고 답의 좌우가 반씩이다", (first, second) => {
    const matched = extraQuestions.filter(({ options }) => {
      const preferences = options.map(({ preference }) => preference);
      return preferences.includes(first) && preferences.includes(second);
    });
    expect(matched).toHaveLength(4);
    expect(matched.filter(({ options }) => options[0].preference === first)).toHaveLength(2);
  });

  it("추가 문항까지 합쳐도 id와 질문이 겹치지 않는다", () => {
    const all = [...questions, ...extraQuestions];
    expect(new Set(all.map(({ id }) => id)).size).toBe(52);
    expect(new Set(all.map(({ text }) => text)).size).toBe(52);
  });

  it.each([0, 1, 2, 3] as const)(
    "모든 문항에서 같은 자리(%i)만 고르면 어느 쪽으로도 쏠리지 않는다",
    (answer) => {
      for (const percent of percentsOf(
        questionsFor(questions.map(() => answer)).map(() => answer),
      )) {
        expect(Math.abs(percent - 50)).toBeLessThan(10);
      }
    },
  );
});

describe("유형별 설명", () => {
  it("16개 유형에 빠짐없이 있다", () => {
    expect(Object.keys(typeDescriptions).sort()).toEqual([...mbtiTypeSlugs].sort());
  });
});

describe("유형별 동물", () => {
  it("16개 유형에 이름, 그림, 공유 미리보기 이미지가 빠짐없이 있다", () => {
    expect(Object.keys(typeAnimals).sort()).toEqual([...mbtiTypeSlugs].sort());
    for (const type of mbtiTypeSlugs) {
      expect(existsSync(`public/mbti/${type}.webp`), type).toBe(true);
      expect(existsSync(`public/mbti/share/${type}.jpg`), type).toBe(true);
    }
  });
});

describe("calculateMbtiResult", () => {
  it("유형은 겹치지 않게 16개다", () => {
    expect(new Set(mbtiTypeSlugs).size).toBe(16);
  });

  it.each(mbtiTypeSlugs)("%s 쪽 답만 고르면 세기와 상관없이 그 유형이 나온다", (slug) => {
    const type = slug.toUpperCase();
    expect(calculateMbtiResult(answersFor(type, "매우")).type).toBe(type);
    expect(calculateMbtiResult(answersFor(type, "조금")).type).toBe(type);
  });

  it("전부 매우면 100%, 전부 조금이면 67%다", () => {
    expect(percentsOf(answersFor("ESTJ", "매우"))).toEqual([100, 100, 100, 100]);
    expect(percentsOf(answersFor("ESTJ", "조금"))).toEqual([67, 67, 67, 67]);
    expect(percentsOf(answersFor("INFP", "매우"))).toEqual([0, 0, 0, 0]);
  });

  it.each([
    ["ESTJ", "INFP", 56, 46],
    ["INFP", "ESTJ", 44, 54],
  ])("5 대 4로 %s가 앞서면 추가 문항까지 합쳐 정한다", (majority, minority, kept, flipped) => {
    const answers = mixAnswers(
      answersFor(minority, "조금"),
      answersFor(majority, "조금"),
      4,
    );
    const keptAnswers = addExtraAnswers(answers, majority);
    expect(calculateMbtiResult(keptAnswers).type).toBe(majority);
    expect(percentsOf(keptAnswers)).toEqual(Array(4).fill(kept));

    const flippedAnswers = addExtraAnswers(answers, minority);
    expect(calculateMbtiResult(flippedAnswers).type).toBe(minority);
    expect(percentsOf(flippedAnswers)).toEqual(Array(4).fill(flipped));
  });

  it.each([
    ["ESTJ", "INFP"],
    ["INFP", "ESTJ"],
  ])("매우 %s 4개가 조금 %s 5개보다 앞선다", (strong, weak) => {
    const answers = mixAnswers(
      answersFor(strong, "매우"),
      answersFor(weak, "조금"),
      4,
    );
    expect(calculateMbtiResult(answers).type).toBe(strong);
  });

  it("답변이 모자라면 결과를 내지 않고 오류를 낸다", () => {
    expect(() =>
      calculateMbtiResult(answersFor("INFP", "매우").slice(1)),
    ).toThrow();
  });
});

describe("추가 문항", () => {
  /** 기본 문항에서 INFP 쪽 "조금"을 기준마다 count개 섞은 ESTJ 답 */
  const estjWith = (count: number) =>
    mixAnswers(answersFor("INFP", "조금"), answersFor("ESTJ", "조금"), count);
  const extraCountOf = (answers: Answer[]) => questionsFor(answers).length - questions.length;

  it("52%와 56%인 기준에는 묻고, 59%부터는 묻지 않는다", () => {
    expect(extraCountOf(estjWith(4))).toBe(16);
    expect(extraCountOf(estjWith(3))).toBe(16);
    expect(extraCountOf(estjWith(2))).toBe(0);
  });

  it("비슷하게 나온 기준의 문항만 묻는다", () => {
    const close = estjWith(4);
    const answers = answersFor("ESTJ", "매우").map((answer, index) =>
      questions[index].options.some(({ preference }) => preference === "S")
        ? close[index]
        : answer,
    );
    const extras = questionsFor(answers).slice(questions.length);
    expect(extras).toHaveLength(4);
    for (const { options } of extras) {
      expect(options.map(({ preference }) => preference).sort()).toEqual(["N", "S"]);
    }
  });

  it("기본 문항을 마치기 전에는 추가 문항을 정하지 않는다", () => {
    expect(questionsFor(estjWith(4).slice(1))).toBe(questions);
  });

  it("추가 문항까지 답해야 마친 것으로 본다", () => {
    const answers = estjWith(4);
    expect(isTestFinished(answers)).toBe(false);
    expect(() => calculateMbtiResult(answers)).toThrow();
    expect(isTestFinished(addExtraAnswers(answers, "ESTJ"))).toBe(true);
    expect(isTestFinished(estjWith(2))).toBe(true);
    expect(isTestFinished([])).toBe(false);
  });

  it("기본 답을 바꿔 물어볼 문항이 달라지면 추가 답을 지운다", () => {
    const answers = addExtraAnswers(estjWith(3), "ESTJ");
    const strong = answersFor("ESTJ", "매우")[0];
    expect(changeAnswer(answers, 0, strong)).toHaveLength(questions.length);
  });

  it("물어볼 문항이 그대로면 추가 답을 남긴다", () => {
    const answers = addExtraAnswers(estjWith(3), "ESTJ");
    expect(changeAnswer(answers, 0, answers[0])).toEqual(answers);
    expect(changeAnswer(answers, 40, 3)).toHaveLength(answers.length);
  });
});

describe("findCloseTypes", () => {
  const closeTypesOf = (type: string, percents: number[]) =>
    findCloseTypes({
      type,
      axisResults: axes.map(([first, second], index) => ({
        first,
        second,
        firstPercent: percents[index],
      })),
    }).map((closeType) => closeType.type);

  it("거의 반반인 기준마다 한 글자만 바꾼 유형을 찾는다", () => {
    expect(closeTypesOf("ISFJ", [48, 52, 44, 56])).toEqual(["ESFJ", "INFJ"]);
  });

  it("45~55%만 거의 반반으로 본다", () => {
    expect(closeTypesOf("INFP", [45, 44, 44, 44])).toEqual(["ENFP"]);
    expect(closeTypesOf("ESTJ", [55, 56, 56, 56])).toEqual(["ISTJ"]);
    expect(closeTypesOf("INFP", [44, 44, 44, 44])).toEqual([]);
    expect(closeTypesOf("ESTJ", [56, 56, 56, 56])).toEqual([]);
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
