"use client";

import Link from "next/link";
import { questions } from "@/data/mbti/questions";
import { calculateMbtiResult, isTestFinished } from "@/lib/mbti";
import { useSavedAnswers } from "@/lib/saved-answers";
import { RestartLink } from "./restart-link";

const primaryClassName =
  "mt-7 block rounded-2xl bg-sand px-6 py-4 text-center text-lg font-extrabold text-ink hover:opacity-90";

export function StartLinks() {
  const answers = useSavedAnswers();

  if (!answers || answers.length === 0) {
    return <RestartLink className={primaryClassName}>검사 시작하기</RestartLink>;
  }

  // 검사를 마친 사람이 시작 화면에 왔다가 결과를 잃지 않게 결과로 가는 버튼을 먼저 보여준다.
  const myType = isTestFinished(answers) ? calculateMbtiResult(answers).type : null;

  return (
    <>
      {myType ? (
        <Link href={`/tests/mbti/result/${myType.toLowerCase()}`} className={primaryClassName}>
          내 결과 보기 ({myType})
        </Link>
      ) : (
        <Link href="/tests/mbti/play" className={primaryClassName}>
          이어서 하기 (
          {answers.length < questions.length
            ? `${answers.length + 1}번째 질문부터`
            : "추가 질문부터"}
          )
        </Link>
      )}
      <RestartLink className="mt-2 block rounded-2xl px-6 py-3 text-center font-bold underline underline-offset-4">
        처음부터 하기
      </RestartLink>
    </>
  );
}
