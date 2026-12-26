import { questions } from "@/data/mbti/questions";
import { StartLinks } from "./start-links";
import { TypeFace } from "./type-face";

// 뒤에 있는 얼굴부터 그린다. 노란 배경에서 구별되도록 색은 유형 배색 대신 따로 정한다.
const crowd = [
  { type: "ESTJ", x: 0, y: 40, palette: { skin: "#8fb8ff", hair: "#221b3a", body: "#ffffff" } },
  { type: "ESFP", x: 230, y: 36, palette: { skin: "#ffb3c7", hair: "#7a3cc2", body: "#ff7a59" } },
  { type: "ISTP", x: 115, y: 0, palette: { skin: "#ffffff", hair: "#ff7a59", body: "#7fd6b0" } },
  { type: "INFP", x: 48, y: 134, palette: { skin: "#7fd6b0", hair: "#1f6f8b", body: "#ffb3c7" } },
  { type: "ENFJ", x: 184, y: 130, palette: { skin: "#ff7a59", hair: "#221b3a", body: "#8fb8ff" } },
];

export default function MbtiStartPage() {
  return (
    <div className="bg-yellow">
      <div className="mx-auto grid min-h-dvh max-w-5xl grid-rows-[1fr_auto] md:grid-cols-2 md:grid-rows-1">
        <div className="px-6 pt-8 pb-10 md:self-center">
          <p className="font-display text-xl">who am i</p>
          <h1 className="mt-10 font-display text-5xl leading-tight md:text-6xl md:leading-tight">
            나는 어떤
            <br />
            사람일까?
          </h1>
          <p className="mt-4 text-lg leading-relaxed">
            {questions.length}개의 질문에 답하면 16가지 성격 유형 중 나를 닮은 얼굴을
            만나요. 너무 고민하지 말고 평소 모습대로 골라 주세요.
          </p>
          <StartLinks />
          <p className="mt-5 text-sm leading-relaxed">
            재미로 보는 간단한 검사이며 공식 MBTI® 검사가 아닙니다. 답변은 지금 쓰는
            브라우저 탭에만 잠시 보관하고 서버로 보내지 않습니다.
          </p>
        </div>
        <svg
          viewBox="0 0 390 320"
          role="img"
          aria-label="서로 다르게 생긴 다섯 사람"
          className="mx-auto block w-full max-w-lg self-end"
        >
          {crowd.map(({ type, x, y, palette }) => (
            <TypeFace
              key={type}
              type={type}
              palette={palette}
              x={x}
              y={y}
              width="160"
              height="216"
              overflow="visible"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
