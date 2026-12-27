import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { preferenceDescriptions } from "@/data/mbti/preferences";
import { typeAnimals } from "@/data/mbti/type-animals";
import { typeDescriptions } from "@/data/mbti/type-descriptions";
import { rankCompatibility, type Relation } from "@/lib/compatibility";
import { mbtiTypeSlugs, parseMbtiType } from "@/lib/mbti";
import { AnimalImage } from "../../animal-image";
import { HomeLink } from "../../home-link";
import { TestLink } from "../../test-link";
import { AxisPercents } from "./axis-percents";
import { CloseTypes } from "./close-types";
import { Compatibility, type RankedType } from "./compatibility";
import { ResultIntro } from "./result-intro";
import { ShareButtons } from "./share-buttons";

// 16개 유형 말고 다른 주소는 404로 처리한다.
export const dynamicParams = false;

export function generateStaticParams() {
  return mbtiTypeSlugs.map((type) => ({ type }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tests/mbti/result/[type]">): Promise<Metadata> {
  const { type } = await params;
  const typeDescription = typeDescriptions[type];
  const animal = typeAnimals[type];

  const name = `${type.toUpperCase()} ${animal.name}`;
  return {
    title: `${type.toUpperCase()} | who am i 성격 유형 검사`,
    description: typeDescription.summary,
    // 이미지의 사이트 주소는 Vercel이 주는 배포 주소로 Next.js가 채운다.
    openGraph: {
      title: `${name} | ${typeDescription.title}`,
      description: typeDescription.summary,
      siteName: "who am i",
      locale: "ko_KR",
      type: "website",
      images: { url: `/mbti/share/${type}.jpg`, width: 1200, height: 630, alt: `${name} 그림` },
    },
  };
}

const toRankedType = (type: string): RankedType => ({
  type,
  animalName: typeAnimals[type].name,
  title: typeDescriptions[type].title,
});

function rankingOf(type: string, relation: Relation) {
  const { best, hardest } = rankCompatibility(type, relation);
  return { best: best.map(toRankedType), hardest: hardest.map(toRankedType) };
}

export default async function MbtiResultPage({
  params,
}: PageProps<"/tests/mbti/result/[type]">) {
  const { type: slug } = await params;
  const preferences = parseMbtiType(slug);
  if (!preferences) notFound();
  const type = slug.toUpperCase();
  const typeDescription = typeDescriptions[slug];
  const animal = typeAnimals[slug];

  return (
    <>
      <HomeLink />
      <div
        style={{ "--type-accent": animal.accent } as CSSProperties}
        className="mx-auto max-w-5xl md:grid md:grid-cols-[2fr_3fr] md:gap-12 md:px-8 md:pt-4 md:pb-12"
      >
        {/* 창이 낮으면 고정했을 때 비율 아래쪽이 잘려 보여서, 높이가 넉넉할 때만 고정한다. */}
        <div className="md:top-12 md:self-start md:[@media(min-height:45rem)]:sticky">
          <AnimalImage
            type={slug}
            alt={`${animal.name} 그림`}
            sizes="(min-width: 1024px) 365px, (min-width: 768px) 36vw, 100vw"
            preload
            className="w-full md:rounded-3xl"
          />
          <div className="hidden md:block">
            <AxisPercents type={type} />
            <TestLink
              visitorOnly
              className="mt-6 block rounded-2xl bg-forest px-6 py-4 text-center text-lg font-bold text-white hover:opacity-90"
            />
          </div>
        </div>

        <div className="px-6 pt-7 pb-12 md:px-0 md:pt-0">
          <p className="font-bold text-muted">
            <ResultIntro type={type} />
          </p>
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4">
            {/* 글자 크기를 크게 설정한 기기에서 네 글자가 두 줄로 나뉘지 않게 화면 폭으로 제한한다. */}
            <h1 className="text-[min(4.5rem,23vw)] leading-none font-extrabold tracking-tighter md:text-[min(4.5rem,17vw)]">
              {type}
            </h1>
            <p className="text-2xl font-extrabold text-(--type-accent)">{animal.name}</p>
          </div>
          <p className="mt-5 text-2xl leading-snug font-extrabold">{typeDescription.title}</p>
          <p className="mt-3 leading-relaxed text-muted">{typeDescription.summary}</p>

          <h2 className="mt-8 font-extrabold text-(--type-accent)">왜 {animal.name}일까요?</h2>
          <p className="mt-1 leading-relaxed">{animal.reason}</p>

          {/* 넓은 화면에서는 왼쪽 그림 아래에 보여준다. */}
          <div className="md:hidden">
            <AxisPercents type={type} />
          </div>
          {/* 왼쪽 칸에 두면 길어져서 고정했을 때 아래가 잘린다. */}
          <CloseTypes type={type} />

          <h2 className="mt-12 text-2xl font-extrabold">이런 점이 빛나요</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-(--type-accent)">
            {typeDescription.strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl font-extrabold">이럴 때는 조금 힘들어요</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-(--type-accent)">
            {typeDescription.challenges.map((challenge) => (
              <li key={challenge}>{challenge}</li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl font-extrabold">사람들과 지낼 때</h2>
          <p className="mt-3 leading-relaxed">{typeDescription.relationships}</p>

          <Compatibility
            rankings={{ lover: rankingOf(slug, "lover"), friend: rankingOf(slug, "friend") }}
          />

          <h2 className="mt-12 text-2xl font-extrabold">나를 위한 작은 팁</h2>
          <p className="mt-3 leading-relaxed">{typeDescription.tip}</p>

          <h2 className="mt-12 text-2xl font-extrabold">네 글자의 뜻</h2>

          <dl className="mt-3 border-t border-line">
            {preferences.map((preference) => {
              const { name, description } = preferenceDescriptions[preference];
              return (
                <div key={preference} className="flex gap-5 border-b border-line py-4">
                  <dt className="w-14 shrink-0">
                    <span className="block text-3xl font-extrabold text-(--type-accent)">{preference}</span>
                    <span className="text-sm text-muted">{name}</span>
                  </dt>
                  <dd className="leading-relaxed">{description}</dd>
                </div>
              );
            })}
          </dl>

          <ShareButtons
            type={type}
            title={`${type} ${animal.name} | who am i 성격 유형 검사`}
          />
          <TestLink className="mt-3 block rounded-2xl bg-forest px-6 py-4 text-center text-lg font-bold text-white hover:opacity-90" />
          <Link
            href="/tests/mbti/types"
            className="mt-2 block rounded-2xl px-6 py-3 text-center font-bold underline underline-offset-4"
          >
            16가지 유형 모두 보기
          </Link>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            재미로 보는 간단한 검사이며 공식 MBTI® 검사가 아닙니다.
          </p>
        </div>
      </div>
    </>
  );
}
