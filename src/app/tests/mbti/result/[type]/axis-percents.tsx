"use client";

import { preferenceDescriptions } from "@/data/mbti/preferences";
import { useMyResult } from "./use-my-result";
import { useSharedPercents } from "./use-shared-percents";

/** 검사한 본인에게는 내 비율을, 공유 링크로 들어온 사람에게는 링크에 담긴 비율을 보여준다. */
export function AxisPercents({ type }: { type: string }) {
  const myResult = useMyResult(type);
  const sharedPercents = useSharedPercents(type);
  const axisResults = myResult?.axisResults ?? sharedPercents;
  if (!axisResults) return null;

  return (
    <>
      <h2 className="mt-12 text-2xl font-extrabold md:mt-8 md:text-xl">
        {myResult ? "나의 성향 비율" : "공유한 사람의 성향 비율"}
      </h2>
      <ul className="mt-3 space-y-4">
        {axisResults.map(({ first, second, firstPercent }) => {
          const isFirst = firstPercent > 50;
          const winnerClassName = "font-bold text-(--type-accent)";
          const otherClassName = "text-muted";
          return (
            <li key={first}>
              <div className="flex justify-between tabular-nums">
                <span className={isFirst ? winnerClassName : otherClassName}>
                  {first} {preferenceDescriptions[first].name} {firstPercent}%
                </span>
                <span className={isFirst ? otherClassName : winnerClassName}>
                  {second} {preferenceDescriptions[second].name} {100 - firstPercent}%
                </span>
              </div>
              <div
                aria-hidden="true"
                className={`mt-1 flex h-2 overflow-hidden rounded-full bg-(--type-accent)/15 ${
                  isFirst ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className="rounded-full bg-(--type-accent)"
                  style={{ width: `${isFirst ? firstPercent : 100 - firstPercent}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
