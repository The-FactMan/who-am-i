import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { preferenceDescriptions } from "@/data/mbti/preferences";
import { typeDescriptions } from "@/data/mbti/type-descriptions";
import { mbtiTypeSlugs, parseMbtiType } from "@/lib/mbti";
import { RestartLink } from "../../restart-link";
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
  const { type } = await params;
  const preferences = parseMbtiType(type);
  if (!preferences) notFound();
  const typeDescription = typeDescriptions[type];

  return (
    <div className="my-auto">
      <p className="font-bold text-accent">나와 가까운 유형은</p>
      <h1 className="mt-2 text-7xl font-bold">{type.toUpperCase()}</h1>

      <p className="mt-4 text-xl leading-snug font-bold">{typeDescription.title}</p>
      <p className="mt-3 leading-relaxed text-muted">{typeDescription.summary}</p>

      <AxisPercents type={type.toUpperCase()} />

      <h2 className="mt-10 text-lg font-bold">이런 점이 빛나요</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
        {typeDescription.strengths.map((strength) => (
          <li key={strength}>{strength}</li>
        ))}
      </ul>

      <h2 className="mt-8 text-lg font-bold">이럴 때는 조금 힘들어요</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
        {typeDescription.challenges.map((challenge) => (
          <li key={challenge}>{challenge}</li>
        ))}
      </ul>

      <h2 className="mt-8 text-lg font-bold">사람들과 지낼 때</h2>
      <p className="mt-3 leading-relaxed">{typeDescription.relationships}</p>

      <h2 className="mt-8 text-lg font-bold">나를 위한 작은 팁</h2>
      <p className="mt-3 leading-relaxed">{typeDescription.tip}</p>

      <h2 className="mt-10 text-lg font-bold">네 글자의 뜻</h2>

      <dl className="mt-3 border-t border-line">
        {preferences.map((preference) => {
          const { name, description } = preferenceDescriptions[preference];
          return (
            <div key={preference} className="flex gap-5 border-b border-line py-4">
              <dt className="w-14 shrink-0">
                <span className="block text-2xl font-bold text-accent">{preference}</span>
                <span className="text-sm text-muted">{name}</span>
              </dt>
              <dd className="self-center leading-relaxed">{description}</dd>
            </div>
          );
        })}
      </dl>

      <RestartLink className="mt-8 block rounded-lg border-2 border-accent px-6 py-4 text-center text-lg font-bold text-accent hover:bg-accent hover:text-white">
        다시 검사하기
      </RestartLink>
      <p className="mt-6 text-sm leading-relaxed text-muted">
        재미로 보는 간단한 검사이며 공식 MBTI® 검사가 아닙니다.
      </p>
    </div>
  );
}
