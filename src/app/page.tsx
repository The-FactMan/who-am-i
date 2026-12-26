import { redirect } from "next/navigation";

// 검사가 하나뿐이라 바로 보낸다. 검사가 늘면 이 페이지를 목록으로 바꾼다.
export default function Home() {
  redirect("/tests/mbti");
}
