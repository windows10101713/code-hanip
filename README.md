# 코드 한입

HTML, CSS, JavaScript를 직접 작성하고 브라우저에서 결과를 확인하며 배우는 한국어 실습 사이트입니다. 초보자도 짧은 미션과 힌트를 따라가며 웹 개발의 기초를 연습할 수 있습니다.

## 주요 기능

- HTML, CSS, JavaScript 기초를 다루는 25개 단계별 레슨
- 코드 편집기와 격리된 브라우저 미리보기
- 레슨별 힌트와 정답 확인 및 순차 학습 진행
- 브라우저에 학습 진도를 저장해 다시 방문해도 이어서 학습
- 자유롭게 코드를 작성할 수 있는 놀이터
- HTML, CSS, JavaScript 용어 30개와 과목별 필터 및 검색
- 모바일 화면과 키보드 사용을 고려한 반응형 인터페이스

## 학습 과정

| 과목 | 레슨 수 | 주요 주제 |
| --- | ---: | --- |
| HTML 기초 | 8 | 제목, 문단, 목록, 이미지, 폼, 시맨틱 구조, 표, 접기/펼치기 |
| CSS 기초 | 8 | 글자와 상자 스타일, 선택자, Flexbox, 반응형, Grid, hover, sticky |
| JavaScript 기초 | 9 | 변수, 조건문, 함수, 이벤트, 배열, 폼, 객체, 카운터, filter/map |

## 시작하기

Node.js 18 이상이 필요합니다.

```bash
npm install
npm run dev
```

터미널에 표시되는 로컬 주소를 브라우저에서 열어 사용하세요.

## 테스트 및 빌드

```bash
npm test
npm run build
npm run preview
```

`npm run build`는 TypeScript 검사와 프로덕션 빌드를 실행합니다. `npm run preview`는 빌드된 사이트를 로컬에서 미리 봅니다.

## 기술 구성

- React 18, TypeScript, Vite
- React Router
- Vitest

## 프로젝트 구조

```text
src/
  components/  공통 레이아웃, 코드 편집기, 미리보기
  content/     레슨과 용어 사전 데이터
  pages/       홈, 레슨, 놀이터, 진행 현황, 용어 사전
  state/       학습 진도 상태
  utils/       레슨 검사와 미리보기 문서 생성
tests/         레슨, 진도, 용어 사전 테스트
```

## 참고

- 학습 진도는 브라우저의 `localStorage`에 저장되며, 같은 브라우저에서 이어서 학습할 수 있습니다. 브라우저 데이터를 지우거나 다른 기기를 사용하면 진도는 공유되지 않습니다.
- 작성한 코드는 `sandbox`가 적용된 iframe 미리보기에서 실행됩니다.
