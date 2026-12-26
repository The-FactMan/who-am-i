"use client";

import Link from "next/link";
import { useState } from "react";
import type { Relation } from "@/lib/compatibility";
import { AnimalImage } from "../../animal-image";

export type RankedType = { type: string; animalName: string; title: string };

type CompatibilityProps = {
  rankings: Record<Relation, { best: RankedType[]; hardest: RankedType[] }>;
};

const relations: readonly { relation: Relation; label: string; rule: string }[] = [
  {
    relation: "lover",
    label: "연인",
    rule: "연인은 세상을 보는 방식(S/N)이 같고 힘을 얻는 방식(E/I)이 다른 유형을 위에 두었어요.",
  },
  {
    relation: "friend",
    label: "친구",
    rule: "친구는 세상을 보는 방식(S/N)과 생활 방식(J/P)이 비슷한 유형을 위에 두었어요.",
  },
];

export function Compatibility({ rankings }: CompatibilityProps) {
  const [selected, setSelected] = useState(relations[0]);
  const { best, hardest } = rankings[selected.relation];

  return (
    <>
      <h2 className="mt-12 text-2xl font-extrabold">잘 맞는 유형</h2>
      <div role="group" aria-label="관계 고르기" className="mt-4 grid grid-cols-2 gap-2">
        {relations.map((item) => (
          <button
            key={item.relation}
            type="button"
            aria-pressed={item === selected}
            onClick={() => setSelected(item)}
            className="min-h-12 cursor-pointer rounded-xl border-2 border-(--type-accent) font-bold text-(--type-accent) aria-pressed:bg-(--type-accent) aria-pressed:text-white"
          >
            {item.label}
          </button>
        ))}
      </div>
      <RankedList label="잘 맞는 유형" types={best} />

      <h3 className="mt-8 text-xl font-extrabold">서로 노력이 필요한 유형</h3>
      <RankedList label="서로 노력이 필요한 유형" types={hardest} />

      <p className="mt-4 text-sm leading-relaxed text-muted">
        과학적 근거가 있는 궁합이 아니라 재미로 정한 순위예요. {selected.rule}
      </p>
    </>
  );
}

function RankedList({ label, types }: { label: string; types: RankedType[] }) {
  return (
    <ol aria-label={label} className="mt-3">
      {types.map(({ type, animalName, title }, index) => (
        <li key={type} className="border-b border-line">
          <Link
            href={`/tests/mbti/result/${type}`}
            className="group flex items-center gap-4 py-3"
          >
            <span className="w-8 shrink-0 font-extrabold text-(--type-accent)">
              {index + 1}위
            </span>
            <AnimalImage type={type} alt="" sizes="64px" className="size-16 shrink-0 rounded-lg" />
            <div className="grow">
              <p className="font-bold group-hover:underline">
                {type.toUpperCase()} {animalName}
              </p>
              <p className="mt-0.5 text-sm leading-normal text-muted">{title}</p>
            </div>
            <svg
              viewBox="0 0 8 14"
              aria-hidden="true"
              className="w-2 shrink-0 fill-none stroke-muted stroke-2"
            >
              <path d="M1 1 L7 7 L1 13" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </li>
      ))}
    </ol>
  );
}
