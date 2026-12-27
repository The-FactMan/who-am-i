import { describe, expect, it } from "vitest";
import { questions } from "../data/mbti/questions";
import { calculateMbtiResult, questionsFor, type Answer } from "./mbti";
import { formatSharedPercents, parseSharedPercents } from "./shared-percents";

describe("공유 링크의 비율", () => {
  it("검사 결과를 링크에 담았다가 그대로 읽는다", () => {
    const mainAnswers = questions.map((_, index) => ((index * 7) % 4) as Answer);
    const answers = questionsFor(mainAnswers).map((_, index) => mainAnswers[index] ?? 0);
    const { type, axisResults } = calculateMbtiResult(answers);
    expect(parseSharedPercents(formatSharedPercents(axisResults), type)).toEqual(axisResults);
  });

  it("네 기준의 앞 글자 비율을 순서대로 적는다", () => {
    const axisResults = parseSharedPercents("#p=28-19-44-33", "INFP");
    expect(axisResults?.map(({ first, firstPercent }) => first + firstPercent)).toEqual([
      "E28",
      "S19",
      "T44",
      "J33",
    ]);
  });

  it.each([
    ["비율이 없음", ""],
    ["숫자가 모자람", "#p=28-19-44"],
    ["숫자가 아님", "#p=28-19-44-abc"],
    ["100을 넘음", "#p=28-19-44-101"],
    ["뒤에 다른 글자가 붙음", "#p=28-19-44-33x"],
    ["유형과 맞지 않음", "#p=72-19-44-33"],
    ["어느 쪽도 아닌 50", "#p=28-19-44-50"],
  ])("읽지 않는 경우: %s", (_, hash) => {
    expect(parseSharedPercents(hash, "INFP")).toBeNull();
  });
});
