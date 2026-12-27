import type { Preference } from "./preferences";

export type Question = {
  id: string;
  text: string;
  options: readonly [Option, Option];
};

type Option = { label: string; preference: Preference };

// 공식 MBTI나 다른 검사 사이트의 문항은 저작권이 있어 직접 쓴 문항만 넣는다.
// 문항 주제를 고를 때 참고한 자료와 한계는 README.md의 "문항의 근거"에 있다.
// 기준마다 9문항(홀수)이라 동점이 나오지 않는다. 문항 수를 바꿀 때도 홀수를 지킨다.
// 늘 왼쪽 답만 골라도 한쪽 성향으로 쏠리지 않게 답의 순서를 섞어 두었다.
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
      { label: "왜 그곳을 골랐고 무엇을 새로 알게 됐는지", preference: "N" },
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
  {
    id: "contact-method",
    text: "친한 친구와 연락할 때 더 편한 방법은?",
    options: [
      { label: "천천히 생각하고 보내는 메시지", preference: "I" },
      { label: "바로 목소리를 듣는 전화", preference: "E" },
    ],
  },
  {
    id: "new-year",
    text: "새해를 맞았다. 더 자주 생각하는 것은?",
    options: [
      { label: "지금 하는 일을 잘 해내는 것", preference: "S" },
      { label: "몇 년 뒤 달라져 있을 내 모습", preference: "N" },
    ],
  },
  {
    id: "friend-wrong-choice",
    text: "친구가 잘못된 선택을 하려는 것 같다. 먼저 하는 일은?",
    options: [
      { label: "왜 그러고 싶은지 마음부터 듣는다", preference: "F" },
      { label: "문제가 되는 점을 솔직하게 말한다", preference: "T" },
    ],
  },
  {
    id: "my-room",
    text: "평소 내 책상이나 방의 모습은?",
    options: [
      { label: "물건마다 제자리가 있다", preference: "J" },
      { label: "어질러져 있어도 찾을 수는 있다", preference: "P" },
    ],
  },
  {
    id: "group-talk",
    text: "모임에서 이야기를 나눌 때 나는?",
    options: [
      { label: "먼저 이야기를 꺼내는 편이다", preference: "E" },
      { label: "다른 사람 이야기를 듣는 편이다", preference: "I" },
    ],
  },
  {
    id: "window-thoughts",
    text: "멍하니 창밖을 볼 때 머릿속에 떠오르는 것은?",
    options: [
      { label: "“만약에”로 시작하는 상상", preference: "N" },
      { label: "오늘 있었던 일이나 할 일", preference: "S" },
    ],
  },
  {
    id: "final-decision",
    text: "중요한 결정에서 끝까지 믿는 것은?",
    options: [
      { label: "꼼꼼히 따져 본 장단점", preference: "T" },
      { label: "내 마음이 가는 쪽", preference: "F" },
    ],
  },
  {
    id: "grocery-shopping",
    text: "장을 보러 갈 때 나는?",
    options: [
      { label: "둘러보다가 끌리는 것을 산다", preference: "P" },
      { label: "살 것을 적어 가서 그것만 산다", preference: "J" },
    ],
  },
  {
    id: "long-gathering",
    text: "즐거운 모임이 세 시간째 이어지고 있다. 나는?",
    options: [
      { label: "슬슬 집에 가서 쉬고 싶다", preference: "I" },
      { label: "이제부터가 진짜 재미있다", preference: "E" },
    ],
  },
  {
    id: "new-technology",
    text: "새로운 기술 소식을 들었다. 먼저 드는 생각은?",
    options: [
      { label: "“지금 어디에 쓸 수 있을까?”", preference: "S" },
      { label: "“앞으로 세상이 어떻게 바뀔까?”", preference: "N" },
    ],
  },
  {
    id: "friends-fight",
    text: "다툰 친구 둘이 나를 찾아왔다. 먼저 하는 일은?",
    options: [
      { label: "두 사람의 속상한 마음을 달랜다", preference: "F" },
      { label: "무엇이 문제였는지 차근차근 따져 본다", preference: "T" },
    ],
  },
  {
    id: "making-plans",
    text: "친구와 만나기로 했다. 더 마음 편한 약속은?",
    options: [
      { label: "시간과 장소를 미리 정한 약속", preference: "J" },
      { label: "“그날 보고 정하자”는 약속", preference: "P" },
    ],
  },
  {
    id: "new-hobby",
    text: "새로운 취미를 시작한다면?",
    options: [
      { label: "모임에 들어가 함께 배운다", preference: "E" },
      { label: "영상을 보며 혼자 익힌다", preference: "I" },
    ],
  },
  {
    id: "choosing-book",
    text: "책을 고를 때 더 손이 가는 것은?",
    options: [
      { label: "상상력을 자극하는 새로운 세계", preference: "N" },
      { label: "실제 경험과 쓸모 있는 정보", preference: "S" },
    ],
  },
  {
    id: "broken-rule",
    text: "딱한 사정이 있는 사람이 규칙을 어겼다. 내 생각은?",
    options: [
      { label: "규칙은 모두에게 똑같아야 한다", preference: "T" },
      { label: "사정에 따라 봐줄 수도 있다", preference: "F" },
    ],
  },
  {
    id: "many-tasks",
    text: "할 일이 여러 개 쌓였을 때 나는?",
    options: [
      { label: "끌리는 것부터 오가며 한다", preference: "P" },
      { label: "순서를 정해 하나씩 끝낸다", preference: "J" },
    ],
  },
  {
    id: "lunch-break",
    text: "바쁜 하루 중 더 기다려지는 점심시간은?",
    options: [
      { label: "혼자 조용히 보내는 시간", preference: "I" },
      { label: "여럿이 떠들며 먹는 시간", preference: "E" },
    ],
  },
  {
    id: "buying-things",
    text: "마음에 드는 물건을 발견했다. 먼저 떠올리는 것은?",
    options: [
      { label: "크기, 가격, 후기 같은 정보", preference: "S" },
      { label: "이걸로 달라질 나의 생활", preference: "N" },
    ],
  },
  {
    id: "best-compliment",
    text: "둘 중 더 듣고 싶은 칭찬은?",
    options: [
      { label: "“너랑 있으면 마음이 편해.”", preference: "F" },
      { label: "“네 판단은 정말 믿을 만해.”", preference: "T" },
    ],
  },
  {
    id: "catching-train",
    text: "기차를 타야 하는 날, 나는?",
    options: [
      { label: "일찍 도착해서 여유 있게 기다린다", preference: "J" },
      { label: "출발 시간에 거의 맞춰 도착한다", preference: "P" },
    ],
  },
  {
    id: "good-news",
    text: "정말 기쁜 일이 생겼다. 나는?",
    options: [
      { label: "여기저기 바로 알린다", preference: "E" },
      { label: "가까운 몇 명에게만 조용히 말한다", preference: "I" },
    ],
  },
  {
    id: "old-photo",
    text: "오래된 사진을 봤을 때 먼저 떠오르는 것은?",
    options: [
      { label: "그 시절이 나에게 남긴 의미", preference: "N" },
      { label: "그날 갔던 장소와 있었던 일", preference: "S" },
    ],
  },
  {
    id: "saying-no",
    text: "부탁을 거절해야 할 때 더 신경 쓰는 것은?",
    options: [
      { label: "안 되는 이유를 분명히 전하는 것", preference: "T" },
      { label: "상대가 상처받지 않게 말하는 것", preference: "F" },
    ],
  },
  {
    id: "undecided",
    text: "아직 정하지 못한 일이 있을 때 나는?",
    options: [
      { label: "더 좋은 선택지가 없는지 기다려 본다", preference: "P" },
      { label: "빨리 정해 버려야 마음이 편하다", preference: "J" },
    ],
  },
];

// 비율이 비슷하게 나온 기준만 더 묻는 문항. 기준마다 4문항(짝수)이라 합쳐도 13문항(홀수)이다.
// 여러 기준이 함께 나올 때 같은 기준이 이어지지 않게 번갈아 두었다.
export const extraQuestions: readonly Question[] = [
  {
    id: "after-crowd",
    text: "하루 종일 사람들을 만난 다음 날, 나는?",
    options: [
      { label: "혼자 쉬면서 기운을 채우고 싶다", preference: "I" },
      { label: "오늘도 누군가를 만나고 싶다", preference: "E" },
    ],
  },
  {
    id: "telling-story",
    text: "겪은 일을 친구에게 전할 때 나는?",
    options: [
      { label: "보고 들은 것을 그대로 전한다", preference: "S" },
      { label: "그 일이 어떤 의미였는지 말한다", preference: "N" },
    ],
  },
  {
    id: "persuading",
    text: "누군가를 설득해야 한다면?",
    options: [
      { label: "근거와 사실을 차례로 보여준다", preference: "T" },
      { label: "마음을 움직일 이야기를 들려준다", preference: "F" },
    ],
  },
  {
    id: "broken-plan",
    text: "여행 중에 계획이 틀어졌다. 나는?",
    options: [
      { label: "새 계획을 세워야 마음이 놓인다", preference: "J" },
      { label: "이것도 재미있겠다 싶다", preference: "P" },
    ],
  },
  {
    id: "next-seat",
    text: "옆자리에 처음 보는 사람이 앉았다. 나는?",
    options: [
      { label: "가볍게 말을 걸어 본다", preference: "E" },
      { label: "말을 걸어오면 대답한다", preference: "I" },
    ],
  },
  {
    id: "frustrating-explanation",
    text: "설명을 듣다가 더 답답한 때는?",
    options: [
      { label: "방법만 있고 이유가 없을 때", preference: "N" },
      { label: "이유만 길고 예시가 없을 때", preference: "S" },
    ],
  },
  {
    id: "sad-movie",
    text: "슬픈 영화를 볼 때 나는?",
    options: [
      { label: "주인공의 마음에 푹 빠진다", preference: "F" },
      { label: "한 걸음 떨어져서 본다", preference: "T" },
    ],
  },
  {
    id: "message-reply",
    text: "급하지 않은 메시지가 왔다. 나는?",
    options: [
      { label: "나중에 답하려다 잊곤 한다", preference: "P" },
      { label: "보자마자 답해 둔다", preference: "J" },
    ],
  },
  {
    id: "speaking-chance",
    text: "여러 사람 앞에서 말할 기회가 생겼다. 나는?",
    options: [
      { label: "떨려도 한번 해 보고 싶다", preference: "E" },
      { label: "되도록 다른 사람에게 맡기고 싶다", preference: "I" },
    ],
  },
  {
    id: "looking-at-painting",
    text: "그림을 볼 때 먼저 눈이 가는 것은?",
    options: [
      { label: "얼마나 실제처럼 잘 그렸는지", preference: "S" },
      { label: "무엇을 말하려는 그림인지", preference: "N" },
    ],
  },
  {
    id: "repeated-mistake",
    text: "팀에서 한 사람이 자꾸 실수한다. 먼저 드는 생각은?",
    options: [
      { label: "“요즘 힘든 일이 있나?”", preference: "F" },
      { label: "“어디서 잘못되는 걸까?”", preference: "T" },
    ],
  },
  {
    id: "packing",
    text: "챙길 물건이 많은 날, 나는?",
    options: [
      { label: "전날 미리 적어 두고 챙긴다", preference: "J" },
      { label: "나가기 전에 생각나는 대로 챙긴다", preference: "P" },
    ],
  },
  {
    id: "empty-schedule",
    text: "며칠 동안 약속이 하나도 없다. 드는 생각은?",
    options: [
      { label: "오랜만에 편하다", preference: "I" },
      { label: "심심해서 누군가를 부르고 싶다", preference: "E" },
    ],
  },
  {
    id: "fun-conversation",
    text: "더 재미있는 대화는?",
    options: [
      { label: "“만약에”로 시작하는 상상 이야기", preference: "N" },
      { label: "요즘 실제로 겪은 이야기", preference: "S" },
    ],
  },
  {
    id: "hurtful-words",
    text: "둘 중 더 듣기 싫은 말은?",
    options: [
      { label: "“네 말은 앞뒤가 안 맞아.”", preference: "T" },
      { label: "“너는 참 차가운 사람이야.”", preference: "F" },
    ],
  },
  {
    id: "housework",
    text: "집안일은 주로 언제 하나?",
    options: [
      { label: "눈에 거슬릴 때 몰아서 한다", preference: "P" },
      { label: "정해 둔 때에 꾸준히 한다", preference: "J" },
    ],
  },
];
