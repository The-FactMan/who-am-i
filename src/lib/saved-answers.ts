import { useSyncExternalStore } from "react";
import { questions } from "../data/mbti/questions";
import type { Answer } from "./mbti";

const storageKey = "mbti-answers";
const noAnswers: readonly Answer[] = [];

// 브라우저 설정으로 저장소가 막혀 있어도 검사는 할 수 있게 메모리에도 둔다.
// 이 경우 새로고침 후 이어서 하기만 되지 않는다.
let currentAnswers: readonly Answer[] | null = null;

function isAnswers(value: unknown): value is Answer[] {
  return (
    Array.isArray(value) &&
    value.length <= questions.length &&
    value.every((answer) => [0, 1, 2, 3].includes(answer))
  );
}

function readAnswers(): readonly Answer[] {
  if (currentAnswers) return currentAnswers;
  try {
    const saved: unknown = JSON.parse(
      sessionStorage.getItem(storageKey) ?? "[]",
    );
    currentAnswers = isAnswers(saved) ? saved : noAnswers;
  } catch {
    currentAnswers = noAnswers;
  }
  return currentAnswers;
}

export function saveAnswers(answers: readonly Answer[]) {
  currentAnswers = answers;
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(answers));
  } catch {
    // 저장소가 막힌 경우. 위의 메모리 값으로 계속 진행한다.
  }
}

export function clearAnswers() {
  saveAnswers(noAnswers);
}

// 값이 바뀌어도 화면에 알리지 않는다. 바꾸는 쪽이 문항이나 페이지를 넘기면서 다시 그린다.
// 알리면 "다시 검사하기"를 누른 순간 결과 화면의 비율이 먼저 사라져 화면이 흔들린다.
const subscribe = () => () => {};

/** 이 탭에 보관한 답변. 서버에서 만든 첫 화면에서는 아직 알 수 없어 null이다. */
export function useSavedAnswers(): readonly Answer[] | null {
  return useSyncExternalStore(subscribe, readAnswers, () => null);
}
