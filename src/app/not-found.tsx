import type { Metadata } from "next";
import Link from "next/link";
import { AnimalImage } from "./tests/mbti/animal-image";

export const metadata: Metadata = {
  title: "없는 페이지 | who am i",
};

export default function NotFound() {
  return (
    <div className="flex min-h-dvh items-center">
      <div className="mx-auto w-full max-w-lg px-6 py-10 text-center">
        <AnimalImage
          type="intp"
          alt=""
          sizes="224px"
          preload
          className="mx-auto w-56 rounded-2xl"
        />
        <h1 className="mt-8 text-3xl font-extrabold">없는 페이지예요</h1>
        <p className="mt-4 leading-relaxed">
          주소가 맞는지 확인하거나 검사를 새로 시작해 주세요.
        </p>
        <Link
          href="/tests/mbti"
          className="mt-8 block rounded-2xl bg-forest px-6 py-4 text-lg font-bold text-white hover:opacity-90"
        >
          검사 첫 화면으로
        </Link>
      </div>
    </div>
  );
}
