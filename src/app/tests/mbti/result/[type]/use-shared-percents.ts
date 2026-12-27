"use client";

import { useSyncExternalStore } from "react";
import { parseSharedPercents } from "@/lib/shared-percents";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** 공유 링크에 담긴 비율. 서버에서 만든 첫 화면에서는 알 수 없어 null이다. */
export function useSharedPercents(type: string) {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => "",
  );
  return parseSharedPercents(hash, type);
}
