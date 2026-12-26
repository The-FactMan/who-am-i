"use client";

import { preferenceDescriptions } from "@/data/mbti/preferences";
import { useMyResult } from "./use-my-result";

/** 검사한 본인에게만 비율을 보여준다. */
export function AxisPercents({ type }: { type: string }) {
  const result = useMyResult(type);
  if (!result) return null;

  return (
    <>
      <h2 className="mt-12 text-2xl font-extrabold md:mt-8 md:text-xl">나의 성향 비율</h2>
      <ul className="mt-3 space-y-4">
        {result.axisResults.map(({ first, second, firstPercent }) => {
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
