"use client";

import Link from "next/link";
import { questions } from "@/data/mbti/questions";
import { useSavedAnswers } from "@/lib/saved-answers";
import { RestartLink } from "./restart-link";

type TestLinkProps = {
  className: string;
  /** 검사를 마치지 않은 사람에게만 보여준다. */
  visitorOnly?: boolean;
};

/** 결과 화면에서 검사로 가는 링크. 링크로 들어온 사람과 검사를 마친 사람의 문구를 나눈다. */
export function TestLink({ className, visitorOnly = false }: TestLinkProps) {
  const answers = useSavedAnswers();

  if (answers?.length === questions.length) {
    return visitorOnly ? null : (
      <RestartLink className={className}>다시 검사하기</RestartLink>
    );
  }
  // 검사를 마친 사람이 새로고침할 때 잠깐 보였다 사라지지 않게, 답변을 확인한 뒤에 보여준다.
  if (visitorOnly && !answers) return null;

  // 풀다 만 답변이 있으면 이어서 하도록 지우지 않는다.
  return (
    <Link href="/tests/mbti/play" className={className}>
      나도 검사하기
    </Link>
  );
}
