# Formwheel_Battle

친구와 실시간으로 퀴즈를 풀며 대결하는 게임.

- 실행: https://semicolonxss.github.io/Formwheel_Battle/
- 프로젝트 목록: https://semicolonxss.github.io/Formwheel/
- 진행 상태: https://semicolonxss.github.io/Formwheel_Check/

## 사용

브라우저에서 실행 링크를 여세요. 화면에 표시된 설명과 버튼으로 진행합니다. 온라인 기능은 Firebase 연결이 필요하며, 방 게임은 같은 코드로 참가합니다. 로컬 저장은 현재 브라우저에만 남습니다.

## 개발 및 검증

정적 HTML/JavaScript 프로젝트입니다. HTTP 서버로 제공하세요. Firebase 운영 설정·Rules는 이 저장소의 화면 파일만 배포해서 바뀌지 않습니다.

```sh
node scripts/check-syntax.cjs
```

첫 검사는 JavaScript 구문과 상대경로 파일 존재를 확인합니다. 모든 앱의 실제 멀티플레이와 운영 권한을 보증하는 검사는 아닙니다.

## 데이터 및 운영 보안

공통 안내: https://semicolonxss.github.io/Formwheel/privacy.html

닉네임·답안·점수·채팅 등이 서버에 저장될 수 있습니다. 새 보안 스키마와 서버 코드는 [Formwheel/firebase-security](https://github.com/SemicolonXSS/Formwheel/tree/main/firebase-security)에 준비했습니다. 현재 운영 적용 및 기존 경로 전환이 완료되었다고 가정하지 마세요. 계정/제공자 설정, 서버 보안 검증이 필요한 항목은 Check에서 별도로 남겨둡니다.

화면 마크업은 `index.html`, 앱별 스타일과 실행 코드는 `assets/`에 분리했습니다. 공통 UI는 Formwheel 저장소의 `shared/`를 사용합니다.

## 🎮 게임 가이드

**실시간 퀴즈 대결** — 방장이 방을 만들고 상대가 코드를 입력해 참가하면 정해진 시간 안에 문제를 풀어 점수를 겨룹니다.

### 플레이 방법

1. 방 생성
2. 방 코드 공유
3. 참가자 입장
4. 라운드 진행
5. 점수·결과 확인

### 주요 기능

- 방 코드 참가
- 제한시간
- 실시간 점수 및 결과

> 실제 버튼 이름과 지원 모드는 배포 버전에 따라 달라질 수 있습니다.

### Classic Battle V2 candidate (운영 적용 대기)

The candidate switches the old denied `battle` and `quizzes` paths to an additive `battleClassicV2` and the existing authenticated Quiz V2 library. The previous database and session-key data are not deleted. This is a casual quiz: question answers are exposed by the existing shared question library, so private-answer competitive ranking requires a trusted service. No rank or prize is awarded. Participants obtain Firebase Authentication UIDs, fixed team slots cap membership, individual answers are immutable and scores are computed from submitted choices. Host phase transitions and answer windows are guarded against server time. Active rooms are never deleted by participants.

Merge `firebase-classic-v2.fragment.json` into the **latest operational** complete rules only after independently validating unchanged other rules and explicit permission. Do not replace or reopen legacy rules. Candidate tests use isolated RTDB emulator REST mock authentication (45 assertions, including eight-player slots), local source tests, no production writes; physical multi-device gameplay remains unverified. `tests/classic-v2.rest.mjs` runs with the full integrated rules on demo-classic-v2, localhost:19421.
