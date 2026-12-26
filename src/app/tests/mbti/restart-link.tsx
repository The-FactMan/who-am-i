"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { clearAnswers } from "@/lib/saved-answers";

/** 보관한 답변을 비우고 첫 문항부터 시작하는 링크 */
export function RestartLink({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <Link href="/tests/mbti/play" onClick={clearAnswers} className={className}>
      {children}
    </Link>
  );
}
