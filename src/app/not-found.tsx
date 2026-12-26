import Link from "next/link";
import { TypeFace } from "./tests/mbti/type-face";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-blue">
      <div className="mx-auto my-auto w-full max-w-lg px-6 py-10 text-center">
        <h1 className="font-display text-4xl">없는 페이지예요</h1>
        <p className="mt-4 leading-relaxed">
          주소가 맞는지 확인하거나 검사를 새로 시작해 주세요.
        </p>
        <Link
          href="/tests/mbti"
          className="mt-8 block rounded-full bg-ink px-6 py-4 font-display text-xl text-white hover:opacity-90"
        >
          검사 첫 화면으로
        </Link>
      </div>
      <TypeFace type="INTP" aria-hidden className="mx-auto block w-56" />
    </div>
  );
}
