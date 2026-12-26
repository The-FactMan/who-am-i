"use client";

import { useMyResult } from "./use-my-result";

/** 남의 결과나 궁합 유형을 볼 때 내 결과로 오해하지 않게 문구를 나눈다. */
export function ResultIntro({ type }: { type: string }) {
  return useMyResult(type) ? "나와 가까운 유형은" : `${type}는 이런 유형이에요`;
}
