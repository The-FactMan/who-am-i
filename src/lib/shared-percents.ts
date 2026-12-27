import { axes } from "../data/mbti/preferences";
import type { AxisResult } from "./mbti";

const prefix = "#p=";

/**
 * 공유 링크 끝에 붙이는 비율. 기준마다 앞 글자(E, S, T, J)의 비율을 순서대로 적는다. (예: "#p=28-19-44-33")
 * 주소에서 # 뒤는 서버로 전송되지 않아, 비율이 서버 기록에 남지 않는다.
 */
export function formatSharedPercents(axisResults: readonly AxisResult[]): string {
  return prefix + axisResults.map(({ firstPercent }) => firstPercent).join("-");
}

/** 공유 링크의 비율을 읽는다. 주소는 누구나 고칠 수 있어, 형식이 틀리거나 유형과 맞지 않으면 null. */
export function parseSharedPercents(hash: string, type: string): AxisResult[] | null {
  const matched = /^#p=(\d{1,3})-(\d{1,3})-(\d{1,3})-(\d{1,3})$/.exec(hash);
  if (!matched) return null;

  const axisResults = axes.map(([first, second], index) => ({
    first,
    second,
    firstPercent: Number(matched[index + 1]),
  }));
  const isValid = axisResults.every(
    ({ first, second, firstPercent }, index) =>
      firstPercent <= 100 &&
      firstPercent !== 50 &&
      type[index] === (firstPercent > 50 ? first : second),
  );
  return isValid ? axisResults : null;
}
