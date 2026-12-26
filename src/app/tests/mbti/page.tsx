import { questions } from "@/data/mbti/questions";
import { StartLinks } from "./start-links";

export default function MbtiStartPage() {
  return (
    <>
      <p className="font-bold text-accent">who am i</p>
      <div className="my-auto py-12">
        <h1 className="text-4xl leading-tight font-bold">
          나는 어떤
          <br />
          사람일까?
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          {questions.length}개의 질문에 답하면 16가지 성격 유형 중 나와 가까운 유형을 알려드려요.
          너무 고민하지 말고 평소 모습에 얼마나 가까운지 골라 주세요.
        </p>
        <StartLinks />
      </div>
      <p className="text-sm leading-relaxed text-muted">
        재미로 보는 간단한 검사이며 공식 MBTI® 검사가 아닙니다. 답변은 지금 쓰는 브라우저 탭에만 잠시 보관하고 서버로 보내지 않습니다.
      </p>
    </>
  );
}
