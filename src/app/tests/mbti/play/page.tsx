"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type MouseEvent } from "react";
import { questions } from "@/data/mbti/questions";
import { calculateMbtiResult, changeAnswer, questionsFor, type Answer } from "@/lib/mbti";
import { saveAnswers, useSavedAnswers } from "@/lib/saved-answers";

// 왼쪽 끝부터 오른쪽 끝까지 한 줄로 이어진 네 자리. 양 끝의 큰 동그라미가 "매우"다.
const answerButtons: readonly { answer: Answer; optionIndex: 0 | 1; label: string }[] = [
  { answer: 0, optionIndex: 0, label: "매우" },
  { answer: 1, optionIndex: 0, label: "조금" },
  { answer: 2, optionIndex: 1, label: "조금" },
  { answer: 3, optionIndex: 1, label: "매우" },
];

// 답을 고른 직후 이 시간(ms) 안에 들어온 클릭은 더블클릭으로 보고 무시한다.
const doubleClickGuardMs = 250;

export default function MbtiPlayPage() {
  const router = useRouter();
  const answers = useSavedAnswers();
  // 직접 넘기기 전(null)에는 아직 답하지 않은 첫 문항을 보여준다. 새로고침하면 여기서 이어진다.
  const [movedIndex, setMovedIndex] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  // 0으로 두면 페이지가 열린 직후의 첫 클릭까지 무시된다.
  const lastSelectedAt = useRef(-Infinity);

  if (!answers) {
    return <p className="px-6 py-24 text-center text-muted">질문을 불러오고 있어요.</p>;
  }

  const askedQuestions = questionsFor(answers);
  const index = movedIndex ?? Math.min(answers.length, askedQuestions.length - 1);
  const question = askedQuestions[index];
  // 추가 문항은 몇 개가 나올지 기본 문항을 마쳐야 알 수 있어 진행률을 따로 센다.
  const isExtra = index >= questions.length;
  const step = isExtra ? index - questions.length + 1 : index + 1;
  const stepCount = isExtra ? askedQuestions.length - questions.length : questions.length;

  function handleSelect(event: MouseEvent, answer: Answer) {
    // 더블클릭의 두 번째 클릭이 다음 문항의 답으로 들어가는 것을 막는다.
    // event.detail(연속 클릭 횟수)로 막으면 같은 자리를 이어서 누를 때 계속 무시된다.
    if (!answers || event.timeStamp - lastSelectedAt.current < doubleClickGuardMs) return;
    lastSelectedAt.current = event.timeStamp;

    const nextAnswers = changeAnswer(answers, index, answer);
    saveAnswers(nextAnswers);

    if (index < questionsFor(nextAnswers).length - 1) {
      setMovedIndex(index + 1);
      return;
    }
    setIsFinished(true);
    const { type } = calculateMbtiResult(nextAnswers);
    router.push(`/tests/mbti/result/${type.toLowerCase()}`);
  }

  return (
    <div className="mx-auto min-h-dvh max-w-xl px-5 py-6 sm:py-12">
      <div className="flex min-h-11 items-center justify-between">
        {index > 0 ? (
          <button
            type="button"
            disabled={isFinished}
            onClick={() => setMovedIndex(index - 1)}
            className="-ml-3 min-h-11 cursor-pointer px-3 font-bold"
          >
            이전 질문
          </button>
        ) : (
          <span />
        )}
        <p className="font-bold tabular-nums">
          {isExtra && "추가 질문 "}
          {step} / {stepCount}
        </p>
      </div>
      <progress
        aria-label="검사 진행률"
        value={step}
        max={stepCount}
        className="mt-2 block h-2 w-full appearance-none overflow-hidden rounded-full bg-line [&::-moz-progress-bar]:bg-forest [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-forest"
      />

      {isExtra && (
        <p className="mt-5 rounded-2xl bg-sage/50 px-4 py-3 leading-relaxed">
          거의 다 왔어요. 비슷하게 나온 부분만 조금 더 물어볼게요.
        </p>
      )}

      <h1
        aria-live="polite"
        className="mt-9 min-h-25 text-2xl leading-snug font-extrabold sm:text-3xl sm:leading-snug sm:mt-14"
      >
        {question.text}
      </h1>

      {/* 두 문장과 동그라미를 상자 하나에 담아, 하나만 고르는 질문으로 보이게 한다. */}
      <div
        role="group"
        aria-label="두 문장 중 더 가까운 쪽 고르기"
        className="mt-5 rounded-3xl bg-linear-to-r from-sage from-50% to-sand to-50% pb-5"
      >
        <div className="grid grid-cols-2">
          {/* 문항이 바뀌어도 동그라미 위치가 움직이지 않게 높이를 넉넉히 잡는다. */}
          {question.options.map(({ label }) => (
            <p
              key={label}
              className="flex min-h-48 items-center justify-center px-4 py-5 text-center text-lg leading-normal font-bold sm:px-8 sm:text-xl"
            >
              {label}
            </p>
          ))}
        </div>
        <div className="relative grid grid-cols-4 px-2">
          <div
            aria-hidden="true"
            className="absolute inset-x-[14%] top-8 h-1 -translate-y-1/2 bg-ink"
          />
          {answerButtons.map(({ answer, optionIndex, label }) => (
            <button
              key={answer}
              type="button"
              disabled={isFinished}
              aria-pressed={answers[index] === answer}
              aria-label={`${label}, ${question.options[optionIndex].label}`}
              onClick={(event) => handleSelect(event, answer)}
              className="group relative flex cursor-pointer flex-col items-center gap-1 rounded-2xl font-bold"
            >
              <span className="flex h-16 items-center">
                <span
                  className={`block rounded-full border-4 border-ink bg-white group-hover:bg-line group-aria-pressed:bg-ink ${
                    label === "매우" ? "size-15" : "size-10"
                  }`}
                />
              </span>
              {label}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="mt-5 min-h-6 text-center text-muted">
        {isFinished
          ? "결과를 여는 중이에요."
          : "더 가까운 쪽으로 동그라미를 하나만 골라 주세요."}
      </p>
    </div>
  );
}
