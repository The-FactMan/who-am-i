import type { Metadata } from "next";
import { Gothic_A1 } from "next/font/google";
import { questions } from "@/data/mbti/questions";
import "./globals.css";

const gothicA1 = Gothic_A1({
  weight: ["400", "700", "800"],
  subsets: ["latin"],
  variable: "--font-gothic-a1",
});

export const metadata: Metadata = {
  title: "who am i | 성격 유형 검사",
  description: `${questions.length}개의 질문으로 알아보는 나의 성격 유형`,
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
