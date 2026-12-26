"use client";

import { useRouter } from "next/navigation";
import { useState, type MouseEvent } from "react";
import type { Preference } from "@/data/mbti/preferences";
import { questions } from "@/data/mbti/questions";
import { calculateMbtiType } from "@/lib/mbti";

export default function MbtiPlayPage() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Preference[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const question = questions[index];

  function handleSelect(event: MouseEvent, preference: Preference) {
    // 더블클릭의 두 번째 클릭이 다음 문항의 답으로 들어가는 것을 막는다.
    if (event.detail > 1) return;

    const nextAnswers = [...answers];
    nextAnswers[index] = preference;
    setAnswers(nextAnswers);

    if (index < questions.length - 1) {
      setIndex(index + 1);
      return;
    }
    setIsFinished(true);
    router.push(
      `/tests/mbti/result/${calculateMbtiType(nextAnswers).toLowerCase()}`,
    );
  }

  return (
    <>
      <div className="flex min-h-11 items-center justify-between">
        {index > 0 ? (
          <button
            type="button"
            disabled={isFinished}
            onClick={() => setIndex(index - 1)}
            className="-ml-3 min-h-11 cursor-pointer px-3 font-bold text-accent"
          >
            이전 질문
          </button>
        ) : (
          <span />
        )}
        <p className="text-muted tabular-nums">
          {index + 1} / {questions.length}
        </p>
      </div>
      <progress
        aria-label="검사 진행률"
        value={index + 1}
        max={questions.length}
        className="mt-3 h-2 w-full appearance-none overflow-hidden rounded-full bg-line [&::-moz-progress-bar]:bg-accent [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:bg-accent"
      />

      <div className="my-auto py-10">
        <h1 aria-live="polite" className="min-h-24 text-2xl leading-snug font-bold">
          {question.text}
        </h1>
        <div className="mt-6 grid gap-3">
          {question.options.map(({ label, preference }, optionIndex) => {
            const isSelected = answers[index] === preference;
            return (
              <button
                key={optionIndex}
                type="button"
                disabled={isFinished}
                aria-pressed={isSelected}
                onClick={(event) => handleSelect(event, preference)}
                className={`min-h-20 cursor-pointer rounded-lg border-2 bg-white px-5 py-4 text-left text-lg hover:border-accent ${
                  isSelected ? "border-accent" : "border-line"
                }`}
              >
                {label}
                {isSelected && (
                  <span className="mt-1 block text-sm font-bold text-accent">
                    고른 답
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <p role="status" className="mt-6 min-h-6 text-muted">
          {isFinished && "결과를 여는 중이에요."}
        </p>
      </div>
    </>
  );
}
