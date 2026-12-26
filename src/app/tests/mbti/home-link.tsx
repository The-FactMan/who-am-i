import Link from "next/link";

/** 화면 왼쪽 위에서 시작 화면으로 가는 링크 */
export function HomeLink() {
  return (
    <div className="mx-auto max-w-5xl px-6 md:px-8 md:pt-6">
      <Link
        href="/tests/mbti"
        aria-label="who am i 시작 화면으로"
        className="inline-flex min-h-12 items-center text-lg font-extrabold"
      >
        who am i
      </Link>
    </div>
  );
}
