# who am i 프로젝트 규칙

성격 유형 검사 웹사이트다. 개인 프로젝트이며, 지금은 MBTI 방식의 검사 하나만 다룬다. 실행 방법, 결정한 이유, 남은 일은 `README.md`에 있다.

## 구조

- `src/data/`: 문항과 성향 설명. 글을 고칠 때 화면 코드를 건드리지 않게 나눴다.
- `src/lib/`: 점수와 궁합 순위 계산. 화면 없이 테스트하려고 나눴다.
- `src/app/tests/<검사 이름>/`: 검사별 화면
- `public/mbti/`: 유형별 동물 그림. 파일 이름은 소문자 유형

## 지킬 것

- 공식 MBTI나 다른 검사 사이트의 문항과 설명을 베끼지 않는다. 저작권이 있다.
- 서비스 이름에 MBTI를 쓰지 않고, 공식 검사가 아니라는 안내를 지우지 않는다. MBTI는 등록 상표다.
- 다른 검사나 궁합을 위한 공통 구조를 미리 만들지 않는다. 실제로 추가할 때 정한다.

## 용어표

| 한글 | 코드에서 쓰는 단어 | 메모 |
|---|---|---|
| 문항 | Question | |
| 선택지 | Option | |
| 고른 답 | Answer | 0~3. 뜻은 `src/lib/mbti.ts`에 있음 |
| 기준 (E/I 등) | Axis | 복수형은 axes |
| 성향 (E, I 등 한 글자) | Preference | |
| 기준별 비율 | Percent | |
| 유형별 동물 | TypeAnimal | 이름과 강조색은 `type-animals.ts`에 있음 |
| 궁합 | Compatibility | 순위 규칙은 `src/lib/compatibility.ts`에 있음 |
| 관계 (연인, 친구) | Relation | lover, friend |
| 유형 (INFP 등) | Type | 주소에 쓰는 소문자 이름은 Slug |

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
