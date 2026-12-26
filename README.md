# who am i

12개의 질문에 답하면 16가지 성격 유형 중 가까운 유형을 알려주는 웹사이트다. 재미로 보는 간단한 검사이며 공식 MBTI® 검사가 아니다. 아직 배포하지 않았다.

## 주요 기능

- 한 화면에 한 문항씩 답하기, 이전 질문으로 돌아가 답 바꾸기
- 유형별 결과 페이지 16개 (예: `/tests/mbti/result/infp`)

## 기술 스택

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Vitest 5

## 실행 방법

Node.js 24.15 이상(24 버전대)이 필요하다.

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 연다.

검사 명령은 다음과 같다.

```bash
npm test
npm run lint
npm run build
```

`npm test`가 `Cannot read properties of undefined (reading 'config')`로 실패하면 현재 경로가 소문자 `c:\`로 시작하는지 확인한다. Vitest는 대문자 `C:\` 경로에서 실행해야 한다.

## 진행 상황 (2026-12-26 기준)

- [x] 1단계: 프로젝트 만들기
- [x] 2단계: 문항 12개(초안)와 점수 계산
- [x] 3단계: 시작, 검사, 결과 화면 연결
- [x] 4단계 앞부분: 유형별 설명 16개(초안)
- [ ] 4단계 뒷부분: 결과 공유와 공유 미리보기
- [ ] 5단계: 배포

결정한 것과 이유:

- DB와 로그인은 두지 않는다. 문항과 결과가 거의 바뀌지 않고, 답변을 저장할 필요가 없다.
- `next.config.ts`에서 Next.js 기본 설정인 `cacheComponents`와 `partialPrefetching`을 뺐다. 켜 두면 화면을 떠나도 입력 상태가 남아 다시 검사할 때 이전 답이 보일 수 있다.
- 다른 심리 검사와 궁합은 나중에 정한다. 지금은 주소를 `/tests/mbti`로 나눠 두기만 했다.
