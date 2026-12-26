"use client";

import { questions } from "@/data/mbti/questions";
import { calculateMbtiResult } from "@/lib/mbti";
import { useSavedAnswers } from "@/lib/saved-answers";

/** 이 탭에서 검사한 결과가 이 유형이면 그 결과, 아니면 null. 링크로 들어온 사람은 답변이 없다. */
export function useMyResult(type: string) {
  const answers = useSavedAnswers();
  if (answers?.length !== questions.length) return null;

  const result = calculateMbtiResult(answers);
  return result.type === type ? result : null;
}
