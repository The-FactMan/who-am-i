"use client";

import Link from "next/link";
import { typeAnimals } from "@/data/mbti/type-animals";
import { findCloseTypes } from "@/lib/mbti";
import { AnimalImage } from "../../animal-image";
import { useMyResult } from "./use-my-result";

/** 비율이 거의 반반인 기준이 있으면, 그 글자만 바꾼 유형도 읽어 보게 안내한다. */
export function CloseTypes({ type }: { type: string }) {
  const result = useMyResult(type);
  const closeTypes = result ? findCloseTypes(result) : [];
  if (closeTypes.length === 0) return null;

  return (
    <div className="mt-8 rounded-2xl bg-(--type-accent)/10 p-5">
      <p className="font-extrabold">
        {closeTypes.map(({ first, second }) => `${first}/${second}`).join(", ")} 비율이 거의
        반반이에요
      </p>
      <p className="mt-1 leading-relaxed">
        답을 조금만 다르게 골랐어도 다른 유형이 나올 수 있어요. 이 유형도 함께 읽어 보세요.
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
        {closeTypes.map((closeType) => {
          const slug = closeType.type.toLowerCase();
          return (
            <li key={slug}>
              <Link
                href={`/tests/mbti/result/${slug}`}
                className="flex min-h-12 items-center gap-2 font-bold hover:underline"
              >
                <AnimalImage type={slug} alt="" sizes="48px" className="size-12 rounded-lg" />
                {closeType.type} {typeAnimals[slug].name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
