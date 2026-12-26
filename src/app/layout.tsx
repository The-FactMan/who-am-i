import type { Metadata } from "next";
import { Jua, Noto_Sans_KR } from "next/font/google";
import { questions } from "@/data/mbti/questions";
import "./globals.css";

const jua = Jua({ weight: "400", subsets: ["latin"], variable: "--font-jua" });
const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  title: "who am i | 성격 유형 검사",
  description: `${questions.length}개의 질문으로 알아보는 나의 성격 유형`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${jua.variable} ${notoSansKr.variable}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
