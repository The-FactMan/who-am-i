import Link from "next/link";

export default function NotFound() {
  return (
    <div className="my-auto">
      <h1 className="text-2xl font-bold">없는 페이지예요</h1>
      <p className="mt-3 text-muted">주소가 맞는지 확인하거나 검사를 새로 시작해 주세요.</p>
      <Link
        href="/tests/mbti"
        className="mt-8 block rounded-lg bg-accent px-6 py-4 text-center font-bold text-white"
      >
        검사 첫 화면으로
      </Link>
    </div>
  );
}
