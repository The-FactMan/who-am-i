export type TypeAnimal = {
  name: string;
  /** 동물 그림에서 가져온 진한 색. 흰 배경 위의 글자와 막대에 쓴다. */
  accent: string;
};

/** 유형별 동물. 키는 결과 주소에 쓰는 소문자 유형이고, 그림은 public/mbti/<키>.webp에 있다. */
export const typeAnimals: Record<string, TypeAnimal> = {
  estj: { name: "비버", accent: "#6b4126" },
  estp: { name: "치타", accent: "#7a6420" },
  esfj: { name: "코끼리", accent: "#5a6673" },
  esfp: { name: "앵무새", accent: "#2f6250" },
  entj: { name: "사자", accent: "#97531f" },
  entp: { name: "여우", accent: "#a8461c" },
  enfj: { name: "리트리버", accent: "#4a6b52" },
  enfp: { name: "수달", accent: "#3a6867" },
  istj: { name: "거북이", accent: "#4c6447" },
  istp: { name: "고양이", accent: "#8a5647" },
  isfj: { name: "펭귄", accent: "#34465a" },
  isfp: { name: "사슴", accent: "#8a5229" },
  intj: { name: "부엉이", accent: "#5b5478" },
  intp: { name: "문어", accent: "#a84a3a" },
  infj: { name: "고래", accent: "#3f628a" },
  infp: { name: "토끼", accent: "#456049" },
};
