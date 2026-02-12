# 국어 선생님 마이페이지 코드 백업 (mock_korean)

이 레포는 `science-circuit-program-teacher-frontend`에서 분리된 **국어 선생님 마이페이지 전용 코드**를 보관합니다.

## 배경

기존 선생님 프론트엔드에서 국어 마이페이지(`/korean-mypage`)는 별도의 디자인/레이아웃을 사용했습니다. 
통합 마이페이지 디자인을 적용하면서 국어 전용 마이페이지 코드를 이 레포로 분리하여 백업합니다.

## 포함된 코드

### 페이지 (`app/korean-mypage/`)
- `page.tsx` - `/korean-mypage` 라우트 페이지

### 컴포넌트 (`components/korean-mypage/`)
- `KoreanTeacherMyPageView.tsx` - 국어 마이페이지 메인 레이아웃
- `TeacherProfileCard.tsx` - 선생님 프로필 카드 (학원, 반, 학생 수)
- `TodoCard.tsx` - 나의 할 일 (백엔드 API 연동)
- `ScheduleCard.tsx` - 시간표 (백엔드 API 연동)
- `AssignmentStatusCard.tsx` - 과제 진행 현황
- `ReviewTestCard.tsx` - 복습 테스트 현황
- `ClinicStudentsCard.tsx` - 클리닉 예정 학생
- `MessageSendCard.tsx` - 메시지 발송
- `MessageInputPanel.tsx` - 메시지 입력 패널
- `ExamScopeCard.tsx` - 시험 범위
- `mock-data.ts` - 목업 데이터 및 타입 정의
- `index.ts` - 모듈 export

### API (`lib/api/korean-mypage.ts`)
국어 선생님 마이페이지 전용 API 함수들

#### Schedule API (시간표)
- `getKoreanSchedules()` - 시간표 목록 조회
- `createKoreanSchedule()` - 시간표 생성
- `updateKoreanSchedule()` - 시간표 수정
- `deleteKoreanSchedule()` - 시간표 삭제
- `bulkSaveKoreanSchedules()` - 시간표 일괄 저장

#### Todo API (할일)
- `getKoreanTodos()` - 할일 목록 조회
- `createKoreanTodo()` - 할일 생성
- `updateKoreanTodo()` - 할일 수정
- `deleteKoreanTodo()` - 할일 삭제
- `toggleKoreanTodo()` - 할일 완료 토글
- `reorderKoreanTodos()` - 할일 순서 변경

#### Exam Scope API (시험 범위)
- `getKoreanExamScopes()` - 시험 범위 목록 조회
- `createKoreanExamScope()` - 시험 범위 생성
- `updateKoreanExamScope()` - 시험 범위 수정
- `deleteKoreanExamScope()` - 시험 범위 삭제

#### 마이그레이션 헬퍼
- `migrateLocalStorageSchedules()` - localStorage 데이터를 서버로 마이그레이션

## 주요 기능

### 1. 선생님 프로필
- 프로필 이미지 (사진 업로드 버튼)
- 학원명, 선생님명
- 학급 선택 드롭다운 (전체/개별 학급)
- 학생 현황 (총원)

### 2. 나의 할 일 (Todo)
- 할일 추가/수정/삭제
- 완료 체크박스
- 마감일 설정
- Drag & Drop 순서 변경
- 백엔드 API 연동 (localStorage 마이그레이션 포함)

### 3. 시간표 (Schedule)
- 주간 시간표 (월~일)
- 시간대별 수업 관리
- 과목명, 학년, 반 정보
- 색상 선택 (8가지)
- 메모 기능
- 백엔드 API 연동 (localStorage 마이그레이션 포함)

### 4. 과제 진행 현황
- 학급별 과제 현황
- 진행률 표시
- 미제출 학생 수

### 5. 복습 테스트 현황
- 학급별 복습 테스트 현황
- 평균 점수
- 완료 학생 수

### 6. 클리닉 예정 학생
- 클리닉 예정 학생 목록
- 과목별 분류

### 7. 메시지 발송
- 학생/학부모 대상 선택
- 메시지 작성 및 발송
- 발송 대상 관리

### 8. 시험 범위
- 학급별 시험 범위 관리
- 교과서 단원 선택
- 활성/비활성 상태 관리
- 백엔드 API 연동

## 원본 프로젝트
- 소스: `science-circuit-program-teacher-frontend`
- 분리 일자: 2026-02-12

## 기술 스택
- Next.js 15 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Radix UI (shadcn/ui)
- SWR for data fetching
- Backend API: `/api/v3/korean/teacher/`

## 백엔드 API 엔드포인트

### Schedule (시간표)
- `GET /api/v3/korean/teacher/schedules/` - 목록 조회
- `POST /api/v3/korean/teacher/schedules/` - 생성
- `PUT /api/v3/korean/teacher/schedules/{id}/` - 수정
- `DELETE /api/v3/korean/teacher/schedules/{id}/` - 삭제
- `POST /api/v3/korean/teacher/schedules/bulk/` - 일괄 저장

### Todo (할일)
- `GET /api/v3/korean/teacher/todos/` - 목록 조회
- `POST /api/v3/korean/teacher/todos/` - 생성
- `PATCH /api/v3/korean/teacher/todos/{id}/` - 수정
- `DELETE /api/v3/korean/teacher/todos/{id}/` - 삭제
- `POST /api/v3/korean/teacher/todos/{id}/toggle/` - 완료 토글
- `POST /api/v3/korean/teacher/todos/reorder/` - 순서 변경

### Exam Scope (시험 범위)
- `GET /api/v3/korean/teacher/exam-scopes/` - 목록 조회
- `POST /api/v3/korean/teacher/exam-scopes/` - 생성
- `PATCH /api/v3/korean/teacher/exam-scopes/{id}/` - 수정
- `DELETE /api/v3/korean/teacher/exam-scopes/{id}/` - 삭제

## 주의사항
- 이 코드는 **백업 목적**으로만 사용됩니다.
- 실제 프로덕션 사용을 위해서는 원본 레포의 최신 의존성과 통합이 필요합니다.
- 백엔드 API 엔드포인트가 활성화되어 있어야 정상 작동합니다.
