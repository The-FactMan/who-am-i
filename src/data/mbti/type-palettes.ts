export type TypePalette = {
  background: string;
  skin: string;
  hair: string;
  body: string;
  /** 흰 배경 위 글자와 막대에 쓰는 진한 색 */
  accent: string;
  /** 비율 막대의 바탕색 */
  track: string;
};

const palettes = {
  NF: {
    background: "#7fd6b0",
    skin: "#ffd042",
    hair: "#ff7a59",
    body: "#1f6f5b",
    accent: "#1f6f5b",
    track: "#c9efdf",
  },
  NT: {
    background: "#8fb8ff",
    skin: "#ffb3c7",
    hair: "#221b3a",
    body: "#3557b7",
    accent: "#3557b7",
    track: "#d9e5ff",
  },
  SJ: {
    background: "#ffd042",
    skin: "#8fb8ff",
    hair: "#221b3a",
    body: "#ff7a59",
    accent: "#a8480a",
    track: "#ffe9a8",
  },
  SP: {
    background: "#ffb3c7",
    skin: "#ffffff",
    hair: "#7a3cc2",
    body: "#b8325c",
    accent: "#b8325c",
    track: "#ffdfe8",
  },
} satisfies Record<string, TypePalette>;

/** 성격 유형을 묶는 흔한 방식(NT, NF, SJ, SP)대로 네 가지 배색을 나눠 쓴다. */
export function typePaletteOf(type: string): TypePalette {
  if (type[1] === "N") return type[2] === "T" ? palettes.NT : palettes.NF;
  return type[3] === "J" ? palettes.SJ : palettes.SP;
}
