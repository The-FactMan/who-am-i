import { questions } from "@/data/mbti/questions";
import { typeAnimals } from "@/data/mbti/type-animals";
import { AnimalImage } from "./animal-image";
import { StartLinks } from "./start-links";

export default function MbtiStartPage() {
  return (
    <div className="bg-forest text-white">
      <div className="mx-auto grid min-h-dvh max-w-5xl grid-rows-[1fr_auto] md:grid-cols-2 md:grid-rows-1">
        <div className="px-6 pt-8 pb-10 md:self-center">
          <p className="text-lg font-extrabold">who am i</p>
          <h1 className="mt-8 text-5xl leading-tight font-extrabold tracking-tight md:text-6xl md:leading-tight">
            나는 어떤
            <br />
            사람일까?
          </h1>
          <p className="mt-4 text-lg leading-relaxed">
            {questions.length}개 안팎의 질문에 답하면 16가지 성격 유형 중 나를 닮은 동물을
            만나요. 너무 고민하지 말고 평소 모습대로 골라 주세요.
          </p>
          <StartLinks />
          <p className="mt-5 text-sm leading-relaxed">
            공개된 성격 검사 자료를 참고해 문항을 새로 썼습니다. 재미로 보는 간단한 검사이며
            공식 MBTI® 검사가 아닙니다. 답변은 지금 쓰는 브라우저 탭에만 잠시 보관하고 서버로
            보내지 않습니다.
          </p>
        </div>
        <div
          role="img"
          aria-label="유형별 동물 16마리"
          className="grid grid-cols-4 self-end md:gap-2 md:self-center md:pr-6"
        >
          {Object.keys(typeAnimals).map((type) => (
            <AnimalImage
              key={type}
              type={type}
              alt=""
              sizes="(min-width: 768px) 120px, 25vw"
              loading="eager"
              className="w-full md:rounded-xl"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
