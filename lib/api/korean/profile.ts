/**
 * Korean API - Profile/마이페이지 endpoints
 * 국어 마이페이지에서 사용하는 API 함수들
 */

import { apiRequest, normalizeApiUrl, getApiBaseUrl } from "../client";
import type { ApiResponse } from "../client";

// ============================================================
// 응답 타입 정의
// ============================================================

/**
 * 학생 프로필 정보 (comprehensive 엔드포인트)
 * 과학 마이페이지와 동일한 flat 구조
 */
export interface StudentProfileData {
  // 학생 기본 정보 (flat)
  name?: string | null;
  school?: string | null;
  grade?: string | number | null;
  academy_name?: string | null;
  academy_id?: number | null;
  
  // 통계 정보
  totalStudyTime?: number;
  totalProblems?: number;
  averageScore?: number;
  
  // 반 정보
  classes?: Array<{
    id: number;
    name: string;
    academy_id?: number;
    teachers?: Array<{
      id: number;
      name: string;
    }>;
  }>;
}

/**
 * 과제 정보
 */
export interface AssignmentData {
  id: number;
  title?: string;
  name?: string;
  description?: string;
  problem_set_id?: number;
  problem_set?: {
    id: number;
    name: string;
    type?: string;
  };
  due_date?: string | null;
  created_at: string;
  completed?: boolean;
  is_completed?: boolean;
  status?: 'pending' | 'in_progress' | 'completed' | 'overdue';
}

/**
 * 대시보드 데이터 (학습 분석용)
 */
export interface DashboardData {
  today_stats?: {
    solved_count?: number;
    correct_count?: number;
    accuracy?: number;
    study_time_minutes?: number;
  };
  progress?: {
    total_problems?: number;
    solved_problems?: number;
    completion_rate?: number;
  };
  category_stats?: Array<{
    category_id: number;
    category_name: string;
    solved_count?: number;
    correct_count?: number;
    accuracy?: number;
  }>;
  // 국어 학습 분석용 필드
  grammar_ratio?: number;
  literature_ratio?: number;
  reading_ratio?: number;
  // 레거시/기타 필드
  [key: string]: unknown;
}

/**
 * 테스트 데이터 (퀴즈)
 */
export interface QuizData {
  id: number;
  title?: string;
  name?: string;
  description?: string;
  quiz_set_id?: number;
  quiz_set?: {
    id: number;
    name: string;
    type?: string;
  };
  due_date?: string | null;
  created_at: string;
  completed?: boolean;
  is_completed?: boolean;
  status?: 'pending' | 'in_progress' | 'completed' | 'overdue';
}

// ============================================================
// API 함수
// ============================================================

/**
 * 학생 프로필 정보 조회
 * 학원, 반, 이름 등 기본 정보를 가져옵니다.
 *
 * @param token - 인증 토큰 (useAuth().getToken() 사용)
 * @returns Promise<ApiResponse<StudentProfileData>>
 */
export async function fetchKoreanProfile(
  token?: string | null
): Promise<ApiResponse<StudentProfileData>> {
  const endpoint = normalizeApiUrl(
    getApiBaseUrl(),
    "/api/student-profile/comprehensive/"
  );
  return apiRequest<StudentProfileData>(endpoint, { method: "GET" }, token);
}

/**
 * 국어 과제 목록 조회
 * 오늘의 과제 목록을 가져옵니다.
 *
 * @param token - 인증 토큰 (useAuth().getToken() 사용)
 * @returns Promise<ApiResponse<AssignmentData[]>>
 */
export async function fetchKoreanAssignments(
  token?: string | null
): Promise<ApiResponse<AssignmentData[]>> {
  const endpoint = normalizeApiUrl(
    getApiBaseUrl(),
    "/api/assignments/my-assignments/?subject=korean"
  );
  return apiRequest<AssignmentData[]>(endpoint, { method: "GET" }, token);
}

/**
 * 국어 대시보드 데이터 조회
 * 학습 분석 데이터를 가져옵니다. (문법/문학/독서 비율 등)
 *
 * @param token - 인증 토큰 (useAuth().getToken() 사용)
 * @returns Promise<ApiResponse<DashboardData>>
 */
export async function fetchKoreanDashboard(
  token?: string | null
): Promise<ApiResponse<DashboardData>> {
  const endpoint = normalizeApiUrl(
    getApiBaseUrl(),
    "/api/main_dashboard/dashboard/?subject=korean"
  );
  return apiRequest<DashboardData>(endpoint, { method: "GET" }, token);
}

/**
 * 국어 퀴즈(테스트) 목록 조회
 * 오늘의 테스트 목록을 가져옵니다.
 * 
 * 참고: 현재 백엔드에 국어 전용 퀴즈 API가 없으므로,
 * 빈 배열을 반환합니다. 추후 API 구현 시 활성화할 수 있습니다.
 *
 * @param token - 인증 토큰 (useAuth().getToken() 사용)
 * @returns Promise<ApiResponse<QuizData[]>>
 */
export async function fetchKoreanQuizzes(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  token?: string | null
): Promise<ApiResponse<QuizData[]>> {
  // TODO: 백엔드에 국어 퀴즈 API 구현 후 아래 코드 활성화
  // const endpoint = normalizeApiUrl(
  //   getApiBaseUrl(),
  //   "/api/v3/korean/problem-sets/?set_type=QUIZ"
  // );
  // return apiRequest<QuizData[]>(endpoint, { method: "GET" }, token);
  
  // 현재는 빈 배열 반환 (API 미구현)
  return {
    success: true,
    data: [],
  };
}

// ============================================================
// 학급 테마 API
// ============================================================

/**
 * 학원 테마 데이터 타입
 * 학생이 속한 학원의 국어 테마 정보
 */
export interface ClassThemeData {
  has_theme: boolean;
  academy_id: number | null;
  academy_name: string | null;
  theme_color: string | null;
  accent_color: string | null;
  logo_image: string | null;
  display_name: string | null;
}

/**
 * 국어 학원 테마 조회
 * 학생이 속한 학원의 테마 색상과 로고를 가져옵니다.
 *
 * @param token - 인증 토큰 (useAuth().getToken() 사용)
 * @returns Promise<ApiResponse<ClassThemeData>>
 */
export async function fetchKoreanClassTheme(
  token?: string | null
): Promise<ApiResponse<ClassThemeData>> {
  const endpoint = normalizeApiUrl(
    getApiBaseUrl(),
    "/api/v3/korean/student/class-theme/"
  );
  return apiRequest<ClassThemeData>(endpoint, { method: "GET" }, token);
}

// ============================================================
// 학생 할일(Todo) API
// ============================================================

/**
 * 학생 할일 데이터 타입
 */
export interface StudentTodoData {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  due_date: string | null;
  order: number;
  created_at: string;
  updated_at: string;
}

/**
 * 학생 할일 목록 조회
 * 
 * @param token - 인증 토큰 (useAuth().getToken() 사용)
 * @returns Promise<ApiResponse<StudentTodoData[]>>
 */
export async function fetchKoreanStudentTodos(
  token?: string | null
): Promise<ApiResponse<StudentTodoData[]>> {
  const endpoint = normalizeApiUrl(
    getApiBaseUrl(),
    "/api/v3/korean/student/todos/"
  );
  return apiRequest<StudentTodoData[]>(endpoint, { method: "GET" }, token);
}

/**
 * 학생 할일 생성
 * 
 * @param token - 인증 토큰
 * @param data - 할일 데이터 { title, description?, due_date? }
 * @returns Promise<ApiResponse<StudentTodoData>>
 */
export async function createKoreanStudentTodo(
  token: string | null,
  data: { title: string; description?: string; due_date?: string }
): Promise<ApiResponse<StudentTodoData>> {
  const endpoint = normalizeApiUrl(
    getApiBaseUrl(),
    "/api/v3/korean/student/todos/"
  );
  return apiRequest<StudentTodoData>(
    endpoint,
    { method: "POST", body: JSON.stringify(data), headers: { "Content-Type": "application/json" } },
    token
  );
}

/**
 * 학생 할일 완료 토글
 * 
 * @param token - 인증 토큰
 * @param todoId - 할일 ID
 * @returns Promise<ApiResponse<StudentTodoData>>
 */
export async function toggleKoreanStudentTodo(
  token: string | null,
  todoId: number
): Promise<ApiResponse<StudentTodoData>> {
  const endpoint = normalizeApiUrl(
    getApiBaseUrl(),
    `/api/v3/korean/student/todos/${todoId}/toggle/`
  );
  return apiRequest<StudentTodoData>(
    endpoint,
    { method: "POST" },
    token
  );
}

/**
 * 학생 할일 삭제
 * 
 * @param token - 인증 토큰
 * @param todoId - 할일 ID
 * @returns Promise<ApiResponse<void>>
 */
export async function deleteKoreanStudentTodo(
  token: string | null,
  todoId: number
): Promise<ApiResponse<void>> {
  const endpoint = normalizeApiUrl(
    getApiBaseUrl(),
    `/api/v3/korean/student/todos/${todoId}/`
  );
  return apiRequest<void>(
    endpoint,
    { method: "DELETE" },
    token
  );
}

// ============================================================
// 시험 범위(Exam Scope) API
// ============================================================

/**
 * 시험 범위 하위 항목 타입
 */
export interface ExamScopeSubItem {
  sub_number: string;
  sub_title: string;
}

/**
 * 시험 범위 항목 타입
 */
export interface ExamScopeItem {
  chapter_type: string;
  chapter_number: string;
  chapter_title: string;
  sub_items?: ExamScopeSubItem[];
}

/**
 * 시험 범위 API 응답 타입
 */
export interface ExamScopeData {
  id: number;
  class_id: number;
  class_name: string;
  school_name: string;
  exam_name: string;
  date_range: string;
  scopes: ExamScopeItem[];
  teacher_name: string;
  updated_at: string | null;
}

/**
 * 국어 시험 범위 조회
 * 학생이 속한 학급의 활성 시험 범위를 가져옵니다.
 *
 * @param token - 인증 토큰 (useAuth().getToken() 사용)
 * @returns Promise<ApiResponse<ExamScopeData[]>>
 */
export async function fetchKoreanExamScope(
  token?: string | null
): Promise<ApiResponse<ExamScopeData[]>> {
  const endpoint = normalizeApiUrl(
    getApiBaseUrl(),
    "/api/v3/korean/student/exam-scope/"
  );
  return apiRequest<ExamScopeData[]>(endpoint, { method: "GET" }, token);
}
