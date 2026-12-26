import type { Metadata } from "next";
import { questions } from "@/data/mbti/questions";
import "./globals.css";

export const metadata: Metadata = {
  title: "who am i | 성격 유형 검사",
  description: `${questions.length}개의 질문으로 알아보는 나의 성격 유형`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-6 py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
