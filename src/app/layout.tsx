import type { Metadata } from "next";
import { Gothic_A1 } from "next/font/google";
import { questions } from "@/data/mbti/questions";
import "./globals.css";

const gothicA1 = Gothic_A1({
  weight: ["400", "700", "800"],
  subsets: ["latin"],
  variable: "--font-gothic-a1",
  // 켜 두면 한글 글꼴 조각 187개(약 1.5MB)를 화면에 쓰지 않아도 모두 미리 받는다.
  preload: false,
});

const description = `${questions.length}개 안팎의 질문으로 알아보는 나의 성격 유형`;

export const metadata: Metadata = {
  title: "who am i | 성격 유형 검사",
  description,
  // 결과 화면은 유형별 미리보기로 바꿔 쓴다.
  openGraph: {
    title: "나는 어떤 사람일까? | who am i",
    description,
    siteName: "who am i",
    locale: "ko_KR",
    type: "website",
    images: {
      url: "/mbti/share/home.jpg",
      width: 1200,
      height: 630,
      alt: "유형별 동물 16마리",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={gothicA1.variable}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
