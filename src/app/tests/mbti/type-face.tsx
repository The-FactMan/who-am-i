import type { SVGProps } from "react";
import { typePaletteOf, type TypePalette } from "@/data/mbti/type-palettes";

const ink = "#221b3a";
const curls = [
  { cx: 48, cy: 72, r: 24 },
  { cx: 70, cy: 46, r: 26 },
  { cx: 102, cy: 36, r: 28 },
  { cx: 134, cy: 48, r: 25 },
  { cx: 153, cy: 74, r: 22 },
];

type TypeFaceProps = SVGProps<SVGSVGElement> & {
  /** 대문자 네 글자 유형 (예: "INFP") */
  type: string;
  palette?: Pick<TypePalette, "skin" | "hair" | "body">;
};

/**
 * 유형의 네 글자로 조합한 얼굴. 글자마다 생김새 하나를 맡는다.
 * 생김새의 설명은 preferences.ts의 faceFeature에 있으니 함께 고친다.
 */
export function TypeFace({
  type,
  palette = typePaletteOf(type),
  ...svgProps
}: TypeFaceProps) {
  const [energy, perception, judgment, lifestyle] = type;

  return (
    <svg viewBox="0 0 200 270" {...svgProps}>
      <path
        d="M18 270 C18 204 52 178 100 178 C148 178 182 204 182 270 V600 H18 Z"
        fill={palette.body}
      />
      <rect x="82" y="150" width="36" height="42" rx="16" fill={palette.skin} />

      {energy === "E" ? (
        <circle cx="100" cy="104" r="62" fill={palette.skin} />
      ) : (
        <rect x="42" y="44" width="116" height="122" rx="34" fill={palette.skin} />
      )}

      {lifestyle === "J" ? (
        <path
          d="M36 96 C34 48 62 26 100 26 C138 26 166 48 164 96 C150 78 124 70 100 70 C76 70 50 78 36 96 Z"
          fill={palette.hair}
        />
      ) : (
        curls.map((curl) => <circle key={curl.cx} {...curl} fill={palette.hair} />)
      )}

      {[76, 124].map((x) =>
        perception === "S" ? (
          <circle key={x} cx={x} cy="106" r="7" fill={ink} />
        ) : (
          <g key={x}>
            <circle cx={x} cy="104" r="13" fill="#ffffff" />
            <circle cx={x + 3} cy="98" r="7" fill={ink} />
          </g>
        ),
      )}

      {judgment === "T" ? (
        <path d="M86 136 H114" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      ) : (
        <>
          <path
            d="M82 132 C88 146 112 146 118 132"
            fill="none"
            stroke={ink}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="60" cy="126" r="8" fill="#ff5a3c" opacity="0.5" />
          <circle cx="140" cy="126" r="8" fill="#ff5a3c" opacity="0.5" />
        </>
      )}
    </svg>
  );
}
