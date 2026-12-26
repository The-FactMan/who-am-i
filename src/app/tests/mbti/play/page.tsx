"use client";

import { useRouter } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { questions } from "@/data/mbti/questions";
import { calculateMbtiResult, type Answer } from "@/lib/mbti";
import { saveAnswers, useSavedAnswers } from "@/lib/saved-answers";

const answerButtons: readonly (readonly { answer: Answer; label: string }[])[] = [
  [
    { answer: 0, label: "매우" },
    { answer: 1, label: "조금" },
  ],
  [
    { answer: 2, label: "조금" },
    { answer: 3, label: "매우" },
  ],
];

export default function MbtiPlayPage() {
  const router = useRouter();
  const answers = useSavedAnswers();
  // 직접 넘기기 전(null)에는 아직 답하지 않은 첫 문항을 보여준다. 새로고침하면 여기서 이어진다.
  const [movedIndex, setMovedIndex] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  if (!answers) {
    return <p className="my-auto text-center text-muted">질문을 불러오고 있어요.</p>;
  }

  const index = movedIndex ?? Math.min(answers.length, questions.length - 1);
  const question = questions[index];

  function handleSelect(event: MouseEvent, answer: Answer) {
    // 더블클릭의 두 번째 클릭이 다음 문항의 답으로 들어가는 것을 막는다.
    if (!answers || event.detail > 1) return;

    const nextAnswers = [...answers];
    nextAnswers[index] = answer;
    saveAnswers(nextAnswers);

    if (index < questions.length - 1) {
      setMovedIndex(index + 1);
      return;
    }
    setIsFinished(true);
    const { type } = calculateMbtiResult(nextAnswers);
    router.push(`/tests/mbti/result/${type.toLowerCase()}`);
  }

  return (
    <>
      <div className="flex min-h-11 items-center justify-between">
        {index > 0 ? (
          <button
            type="button"
            disabled={isFinished}
            onClick={() => setMovedIndex(index - 1)}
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
        <div className="mt-6 grid grid-cols-2 gap-3">
          {question.options.map(({ label }, optionIndex) => (
            <div
              key={optionIndex}
              role="group"
              aria-label={label}
              className="flex flex-col rounded-lg border-2 border-line bg-white p-3"
            >
              {/* 문항이 바뀌어도 버튼 위치가 움직이지 않게 높이를 넉넉히 잡는다. */}
              <p className="mb-4 flex min-h-32 grow items-center justify-center text-center leading-relaxed sm:text-lg">
                {label}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {answerButtons[optionIndex].map(({ answer, label: buttonLabel }) => (
                  <button
                    key={answer}
                    type="button"
                    disabled={isFinished}
                    aria-pressed={answers[index] === answer}
                    onClick={(event) => handleSelect(event, answer)}
                    className="min-h-14 cursor-pointer rounded-md border-2 border-accent font-bold text-accent hover:bg-paper aria-pressed:bg-accent aria-pressed:text-white"
                  >
                    {buttonLabel}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p role="status" className="mt-6 min-h-6 text-muted">
          {isFinished && "결과를 여는 중이에요."}
        </p>
      </div>
    </>
  );
}
