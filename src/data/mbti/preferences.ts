/** 네 가지 기준. 결과 글자의 순서(E/I → S/N → T/F → J/P)도 이 배열을 따른다. */
export const axes = [
  ["E", "I"],
  ["S", "N"],
  ["T", "F"],
  ["J", "P"],
] as const;

export type Preference = (typeof axes)[number][number];

export const preferenceDescriptions: Record<
  Preference,
  {
    name: string;
    description: string;
    /** 결과 얼굴에서 이 성향이 맡은 생김새 */
    faceFeature: string;
  }
> = {
  E: {
    name: "외향",
    description: "사람들과 어울리고 이야기하면서 힘을 얻는 편이에요.",
    faceFeature: "둥근 얼굴",
  },
  I: {
    name: "내향",
    description: "혼자만의 시간을 보내면서 힘을 채우는 편이에요.",
    faceFeature: "네모난 얼굴",
  },
  S: {
    name: "감각",
    description: "직접 보고 겪은 것과 구체적인 사실에 먼저 눈이 가요.",
    faceFeature: "앞을 보는 눈",
  },
  N: {
    name: "직관",
    description: "숨은 의미와 앞으로의 가능성에 먼저 눈이 가요.",
    faceFeature: "위를 보는 눈",
  },
  T: {
    name: "사고",
    description: "결정할 때 근거와 논리가 맞는지를 먼저 따져요.",
    faceFeature: "일자 입",
  },
  F: {
    name: "감정",
    description: "결정할 때 사람들의 마음과 관계를 먼저 살펴요.",
    faceFeature: "웃는 입",
  },
  J: {
    name: "판단",
    description: "미리 계획하고 정해 둔 대로 진행할 때 마음이 편해요.",
    faceFeature: "단정한 머리",
  },
  P: {
    name: "인식",
    description: "상황에 맞춰 그때그때 정할 때 마음이 편해요.",
    faceFeature: "곱슬머리",
  },
};
