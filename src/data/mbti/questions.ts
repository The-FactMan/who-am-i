import type { Preference } from "./preferences";

export type Question = {
  id: string;
  text: string;
  options: readonly [Option, Option];
};

type Option = { label: string; preference: Preference };

// 공식 MBTI나 다른 검사 사이트의 문항은 저작권이 있어 직접 쓴 문항만 넣는다.
// 기준마다 3문항(홀수)이라 동점이 나오지 않는다. 문항 수를 바꿀 때도 홀수를 지킨다.
// 늘 첫 번째 답만 골라도 한쪽으로 쏠리지 않게 답의 순서를 섞어 두었다.
export const questions: readonly Question[] = [
  {
    id: "friday-evening",
    text: "일주일 내내 바빴던 금요일 저녁, 더 끌리는 쪽은?",
    options: [
      { label: "친구들을 만나 실컷 떠든다", preference: "E" },
      { label: "집에서 혼자 조용히 쉰다", preference: "I" },
    ],
  },
  {
    id: "travel-story",
    text: "친구가 여행 이야기를 들려줄 때 더 궁금한 것은?",
    options: [
      { label: "그곳의 분위기와 거기서 떠오른 생각", preference: "N" },
      { label: "어디에 가서 무엇을 먹고 얼마를 썼는지", preference: "S" },
    ],
  },
  {
    id: "failed-exam",
    text: "친구가 시험을 망쳤다며 속상해한다. 먼저 나오는 말은?",
    options: [
      { label: "“어느 부분이 어려웠어? 같이 보자.”", preference: "T" },
      { label: "“많이 속상하겠다. 정말 열심히 했잖아.”", preference: "F" },
    ],
  },
  {
    id: "travel-plan",
    text: "여행을 앞둔 나의 준비 방식은?",
    options: [
      { label: "숙소만 잡고 나머지는 가서 정한다", preference: "P" },
      { label: "날짜별 일정과 식당까지 정해 둔다", preference: "J" },
    ],
  },
  {
    id: "new-people",
    text: "처음 보는 사람이 많은 모임에 갔다. 나는?",
    options: [
      { label: "아는 사람 곁에서 분위기를 살핀다", preference: "I" },
      { label: "먼저 말을 걸며 여러 사람과 인사한다", preference: "E" },
    ],
  },
  {
    id: "after-movie",
    text: "영화를 보고 나서 더 오래 이야기하게 되는 것은?",
    options: [
      { label: "인상 깊었던 장면과 배우의 연기", preference: "S" },
      { label: "숨은 의미와 그 뒤에 이어질 이야기", preference: "N" },
    ],
  },
  {
    id: "split-opinions",
    text: "함께하는 과제에서 의견이 갈렸다. 더 중요한 것은?",
    options: [
      { label: "모두가 마음 상하지 않고 받아들이는 것", preference: "F" },
      { label: "근거가 더 탄탄한 의견을 고르는 것", preference: "T" },
    ],
  },
  {
    id: "deadline",
    text: "마감이 일주일 남은 일이 있다. 나는?",
    options: [
      { label: "할 일을 나눠 미리 조금씩 끝낸다", preference: "J" },
      { label: "마감이 가까워졌을 때 몰아서 집중한다", preference: "P" },
    ],
  },
  {
    id: "organize-thoughts",
    text: "고민이 생겼을 때 생각이 더 잘 정리되는 때는?",
    options: [
      { label: "누군가에게 이야기할 때", preference: "E" },
      { label: "혼자 곰곰이 생각할 때", preference: "I" },
    ],
  },
  {
    id: "learning",
    text: "새로운 일을 배울 때 먼저 알고 싶은 것은?",
    options: [
      { label: "전체 그림과 그렇게 하는 원리", preference: "N" },
      { label: "구체적인 예시와 따라 할 순서", preference: "S" },
    ],
  },
  {
    id: "feedback",
    text: "열심히 만든 결과물을 보여줬다. 더 고마운 말은?",
    options: [
      { label: "고치면 좋을 점을 정확히 짚어 주는 말", preference: "T" },
      { label: "애쓴 부분을 먼저 알아봐 주는 말", preference: "F" },
    ],
  },
  {
    id: "canceled-plan",
    text: "주말 약속이 갑자기 취소됐다. 나는?",
    options: [
      { label: "그때그때 끌리는 대로 시간을 보낸다", preference: "P" },
      { label: "빈 시간에 할 일을 바로 다시 정한다", preference: "J" },
    ],
  },
];
