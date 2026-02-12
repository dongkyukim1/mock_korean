# 국어 마이페이지 코드 백업 (mock_korean)

이 레포는 `science-circuit-program-student-frontend`에서 분리된 **국어 마이페이지 전용 코드**를 보관합니다.

## 배경

기존 학생 프론트엔드에서 국어 마이페이지(`/profile/korean`)는 과학 마이페이지(`/profile`)와 별도의 디자인/레이아웃을 사용했습니다.
통합 마이페이지 디자인을 적용하면서 국어 전용 마이페이지 코드를 이 레포로 분리하여 백업합니다.

## 포함된 코드

### 컴포넌트 (`components/profile-korean/`)
- `KoreanProfileView.tsx` - 국어 마이페이지 메인 레이아웃
- `ProfileCard.tsx` - 프로필 카드 (학원, 반, 이름)
- `TodayTaskCard.tsx` - 오늘의 과제/테스트
- `TodoCard.tsx` - 나의 할 일 (백엔드 API 연동)
- `ExamScopeCard.tsx` - 시험 범위
- `TextbookCard.tsx` - 나의 교과서 (CategoryNode API 연동)
- `LearningAnalysisCard.tsx` - 학습 분석 도넛 차트
- `mock-data.ts` - 목업 데이터 및 타입 정의
- `index.ts` - 모듈 export

### 페이지 (`app/profile/korean/`)
- `page.tsx` - `/profile/korean` 라우트 페이지

### API (`lib/api/korean/`)
- `profile.ts` - 국어 마이페이지 전용 API 함수들
  - `fetchKoreanProfile` - 학생 프로필 조회
  - `fetchKoreanAssignments` - 과제 목록 조회
  - `fetchKoreanDashboard` - 대시보드 데이터 조회
  - `fetchKoreanQuizzes` - 퀴즈 목록 조회
  - `fetchKoreanExamScope` - 시험 범위 조회
  - `fetchKoreanClassTheme` - 학원 테마 조회
  - `fetchKoreanStudentTodos` / `createKoreanStudentTodo` / `toggleKoreanStudentTodo` / `deleteKoreanStudentTodo` - 할일 CRUD

## 원본 프로젝트
- 소스: `science-circuit-program-student-frontend`
- 분리 일자: 2026-02-12
