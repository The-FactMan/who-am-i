import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { preferenceDescriptions } from "@/data/mbti/preferences";
import { typeDescriptions } from "@/data/mbti/type-descriptions";
import { typePaletteOf } from "@/data/mbti/type-palettes";
import { mbtiTypeSlugs, parseMbtiType } from "@/lib/mbti";
import { RestartLink } from "../../restart-link";
import { TypeFace } from "../../type-face";
import { AxisPercents } from "./axis-percents";

// 16개 유형 말고 다른 주소는 404로 처리한다.
export const dynamicParams = false;

export function generateStaticParams() {
  return mbtiTypeSlugs.map((type) => ({ type }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tests/mbti/result/[type]">): Promise<Metadata> {
  const { type } = await params;
  return { title: `${type.toUpperCase()} | who am i 성격 유형 검사` };
}

export default async function MbtiResultPage({
  params,
}: PageProps<"/tests/mbti/result/[type]">) {
  const { type: slug } = await params;
  const preferences = parseMbtiType(slug);
  if (!preferences) notFound();
  const type = slug.toUpperCase();
  const typeDescription = typeDescriptions[slug];
  const palette = typePaletteOf(type);
  const faceFeatures = preferences.map(
    (preference) => preferenceDescriptions[preference].faceFeature,
  );

  return (
    <div
      style={
        {
          backgroundColor: palette.background,
          "--type-accent": palette.accent,
          "--type-track": palette.track,
        } as CSSProperties
      }
    >
      <div className="pt-8 text-center">
        <p className="font-bold">나와 가까운 유형은</p>
        <h1 className="font-display text-8xl leading-none">{type}</h1>
        <TypeFace
          type={type}
          role="img"
          aria-label={`${type} 얼굴: ${faceFeatures.join(", ")}`}
          className="mx-auto mt-2 block w-60"
        />
      </div>

      <div className="mx-auto min-h-dvh max-w-2xl rounded-t-4xl bg-white px-6 pt-9 pb-12 sm:px-12">
        <p className="font-display text-3xl leading-snug">{typeDescription.title}</p>
        <p className="mt-3 leading-relaxed text-muted">{typeDescription.summary}</p>

        <AxisPercents type={type} />

        <h2 className="mt-10 font-display text-2xl">이런 점이 빛나요</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-(--type-accent)">
          {typeDescription.strengths.map((strength) => (
            <li key={strength}>{strength}</li>
          ))}
        </ul>

        <h2 className="mt-10 font-display text-2xl">이럴 때는 조금 힘들어요</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-(--type-accent)">
          {typeDescription.challenges.map((challenge) => (
            <li key={challenge}>{challenge}</li>
          ))}
        </ul>

        <h2 className="mt-10 font-display text-2xl">사람들과 지낼 때</h2>
        <p className="mt-3 leading-relaxed">{typeDescription.relationships}</p>

        <h2 className="mt-10 font-display text-2xl">나를 위한 작은 팁</h2>
        <p className="mt-3 leading-relaxed">{typeDescription.tip}</p>

        <h2 className="mt-10 font-display text-2xl">네 글자의 뜻</h2>

        <dl className="mt-3 border-t border-line">
          {preferences.map((preference) => {
            const { name, description, faceFeature } = preferenceDescriptions[preference];
            return (
              <div key={preference} className="flex gap-5 border-b border-line py-4">
                <dt className="w-14 shrink-0">
                  <span className="block font-display text-3xl text-(--type-accent)">{preference}</span>
                  <span className="text-sm text-muted">{name}</span>
                </dt>
                <dd className="leading-relaxed">
                  {description}
                  <span className="mt-1 block text-sm text-muted">얼굴에서는 {faceFeature}</span>
                </dd>
              </div>
            );
          })}
        </dl>

        <RestartLink className="mt-10 block rounded-full bg-ink px-6 py-4 text-center font-display text-xl text-white hover:opacity-90">
          다시 검사하기
        </RestartLink>
        <p className="mt-6 text-sm leading-relaxed text-muted">
          재미로 보는 간단한 검사이며 공식 MBTI® 검사가 아닙니다.
        </p>
      </div>
    </div>
  );
}
