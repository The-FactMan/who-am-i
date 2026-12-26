import type { Metadata } from "next";
import Link from "next/link";
import { typeAnimals } from "@/data/mbti/type-animals";
import { AnimalImage } from "../animal-image";
import { HomeLink } from "../home-link";
import { TestLink } from "../test-link";

export const metadata: Metadata = {
  title: "16가지 유형 모아보기 | who am i 성격 유형 검사",
};

export default function MbtiTypesPage() {
  return (
    <>
      <HomeLink />
      <div className="mx-auto max-w-5xl px-6 pt-4 pb-10 md:px-8 md:pb-12">
        <h1 className="text-4xl font-extrabold tracking-tight">16가지 유형 모아보기</h1>
        <p className="mt-3 leading-relaxed text-muted">
          궁금한 동물을 누르면 어떤 유형인지 볼 수 있어요.
        </p>

        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-x-6 md:gap-y-8">
          {Object.entries(typeAnimals).map(([type, animal]) => (
            <li key={type}>
              <Link href={`/tests/mbti/result/${type}`} className="group block">
                <AnimalImage
                  type={type}
                  alt=""
                  sizes="(min-width: 1024px) 222px, (min-width: 768px) 22vw, 44vw"
                  className="w-full rounded-2xl"
                />
                <p className="mt-2 font-bold group-hover:underline">
                  {type.toUpperCase()} {animal.name}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <TestLink className="mt-10 block rounded-2xl bg-forest px-6 py-4 text-center text-lg font-bold text-white hover:opacity-90" />
        <p className="mt-6 text-sm leading-relaxed text-muted">
          재미로 보는 간단한 검사이며 공식 MBTI® 검사가 아닙니다.
        </p>
      </div>
    </>
  );
}
