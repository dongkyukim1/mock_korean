/**
 * 국어 선생님 마이페이지 API
 * 
 * 시간표(스케줄)와 투두(할일) 관리 API
 */

import { API_BASE_URL, fetchWithRetry } from "./core";

// ============================================
// Types
// ============================================

export interface KoreanTeacherSchedule {
  id: number;
  day: string; // 월,화,수,목,금,토,일
  hour: number; // 0-23
  subject: string;
  grade: string;
  class_name: string;
  memo: string;
  color: string;
  teacher_name?: string;
  created_at?: string;
  updated_at?: string;
}

export interface KoreanTeacherScheduleInput {
  day: string;
  hour: number;
  subject: string;
  grade?: string;
  class_name?: string;
  memo?: string;
  color?: string;
}

export interface KoreanTeacherTodo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  due_date: string | null;
  order: number;
  teacher_name?: string;
  created_at?: string;
  updated_at?: string;
}

export interface KoreanTeacherTodoInput {
  title: string;
  description?: string;
  completed?: boolean;
  due_date?: string | null;
}

// ============================================
// Schedule API
// ============================================

const SCHEDULE_BASE_URL = `${API_BASE_URL}/v3/korean/teacher/schedules`;

/**
 * 스케줄 목록 조회
 */
export async function getKoreanSchedules(): Promise<KoreanTeacherSchedule[]> {
  const response = await fetchWithRetry(`${SCHEDULE_BASE_URL}/`, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("스케줄 목록을 불러오는데 실패했습니다.");
  }

  const data = await response.json();
  // DRF pagination 또는 직접 배열 반환 처리
  return Array.isArray(data) ? data : data.results || [];
}

/**
 * 스케줄 생성
 */
export async function createKoreanSchedule(
  schedule: KoreanTeacherScheduleInput
): Promise<KoreanTeacherSchedule> {
  const response = await fetchWithRetry(`${SCHEDULE_BASE_URL}/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(schedule),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "스케줄 생성에 실패했습니다.");
  }

  return response.json();
}

/**
 * 스케줄 수정
 */
export async function updateKoreanSchedule(
  id: number,
  schedule: Partial<KoreanTeacherScheduleInput>
): Promise<KoreanTeacherSchedule> {
  const response = await fetchWithRetry(`${SCHEDULE_BASE_URL}/${id}/`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(schedule),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "스케줄 수정에 실패했습니다.");
  }

  return response.json();
}

/**
 * 스케줄 삭제
 */
export async function deleteKoreanSchedule(id: number): Promise<void> {
  const response = await fetchWithRetry(`${SCHEDULE_BASE_URL}/${id}/`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("스케줄 삭제에 실패했습니다.");
  }
}

/**
 * 스케줄 일괄 저장 (localStorage 마이그레이션용)
 */
export async function bulkSaveKoreanSchedules(
  schedules: KoreanTeacherScheduleInput[]
): Promise<{ message: string; schedules: KoreanTeacherSchedule[] }> {
  const response = await fetchWithRetry(`${SCHEDULE_BASE_URL}/bulk/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ schedules }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "스케줄 일괄 저장에 실패했습니다.");
  }

  return response.json();
}

// ============================================
// Todo API
// ============================================

const TODO_BASE_URL = `${API_BASE_URL}/v3/korean/teacher/todos`;

/**
 * 투두 목록 조회
 */
export async function getKoreanTodos(): Promise<KoreanTeacherTodo[]> {
  const response = await fetchWithRetry(`${TODO_BASE_URL}/`, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("투두 목록을 불러오는데 실패했습니다.");
  }

  const data = await response.json();
  return Array.isArray(data) ? data : data.results || [];
}

/**
 * 투두 생성
 */
export async function createKoreanTodo(
  todo: KoreanTeacherTodoInput
): Promise<KoreanTeacherTodo> {
  const response = await fetchWithRetry(`${TODO_BASE_URL}/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "투두 생성에 실패했습니다.");
  }

  return response.json();
}

/**
 * 투두 수정
 */
export async function updateKoreanTodo(
  id: number,
  todo: Partial<KoreanTeacherTodoInput>
): Promise<KoreanTeacherTodo> {
  const response = await fetchWithRetry(`${TODO_BASE_URL}/${id}/`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "투두 수정에 실패했습니다.");
  }

  return response.json();
}

/**
 * 투두 삭제
 */
export async function deleteKoreanTodo(id: number): Promise<void> {
  const response = await fetchWithRetry(`${TODO_BASE_URL}/${id}/`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("투두 삭제에 실패했습니다.");
  }
}

/**
 * 투두 완료 상태 토글
 */
export async function toggleKoreanTodo(
  id: number
): Promise<KoreanTeacherTodo> {
  const response = await fetchWithRetry(`${TODO_BASE_URL}/${id}/toggle/`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("투두 상태 변경에 실패했습니다.");
  }

  return response.json();
}

/**
 * 투두 순서 변경
 */
export async function reorderKoreanTodos(
  todoIds: number[]
): Promise<{ message: string; order: number[] }> {
  const response = await fetchWithRetry(`${TODO_BASE_URL}/reorder/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ todo_ids: todoIds }),
  });

  if (!response.ok) {
    throw new Error("투두 순서 변경에 실패했습니다.");
  }

  return response.json();
}

// ============================================
// Exam Scope API (시험 범위)
// ============================================

const EXAM_SCOPE_BASE_URL = `${API_BASE_URL}/v3/korean/teacher/exam-scopes`;

/**
 * 시험 범위 항목의 하위 항목 타입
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
 * 시험 범위 데이터 타입
 */
export interface KoreanExamScope {
  id: number;
  class_model: number;
  class_model_id: number;
  class_name: string;
  school_name: string;
  exam_name: string;
  date_range: string;
  scopes: ExamScopeItem[];
  is_active: boolean;
  teacher_name?: string;
  created_at?: string;
  updated_at?: string;
}

/**
 * 시험 범위 생성/수정용 입력 타입
 */
export interface KoreanExamScopeInput {
  class_model: number;
  school_name: string;
  exam_name: string;
  date_range?: string;
  scopes: ExamScopeItem[];
  is_active?: boolean;
}

/**
 * 시험 범위 목록 조회
 * @param classModelId - 특정 학급의 시험 범위만 조회 (선택)
 */
export async function getKoreanExamScopes(
  classModelId?: number
): Promise<KoreanExamScope[]> {
  const params = new URLSearchParams();
  if (classModelId) {
    params.set("class_model", String(classModelId));
  }
  const query = params.toString();
  const url = `${EXAM_SCOPE_BASE_URL}/${query ? `?${query}` : ""}`;

  const response = await fetchWithRetry(url, { method: "GET" });

  if (!response.ok) {
    throw new Error("시험 범위 목록을 불러오는데 실패했습니다.");
  }

  const data = await response.json();
  return Array.isArray(data) ? data : data.results || [];
}

/**
 * 시험 범위 생성
 */
export async function createKoreanExamScope(
  input: KoreanExamScopeInput
): Promise<KoreanExamScope> {
  const response = await fetchWithRetry(`${EXAM_SCOPE_BASE_URL}/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "시험 범위 생성에 실패했습니다.");
  }

  return response.json();
}

/**
 * 시험 범위 수정
 */
export async function updateKoreanExamScope(
  id: number,
  input: Partial<KoreanExamScopeInput>
): Promise<KoreanExamScope> {
  const response = await fetchWithRetry(`${EXAM_SCOPE_BASE_URL}/${id}/`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "시험 범위 수정에 실패했습니다.");
  }

  return response.json();
}

/**
 * 시험 범위 삭제
 */
export async function deleteKoreanExamScope(id: number): Promise<void> {
  const response = await fetchWithRetry(`${EXAM_SCOPE_BASE_URL}/${id}/`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("시험 범위 삭제에 실패했습니다.");
  }
}

// ============================================
// Migration Helper
// ============================================

/**
 * localStorage의 스케줄 데이터를 서버로 마이그레이션
 * 기존 localStorage 데이터가 있으면 서버로 업로드하고 localStorage는 비움
 */
export async function migrateLocalStorageSchedules(): Promise<boolean> {
  const LOCAL_STORAGE_KEY = "teacher_schedules";
  
  try {
    const localData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!localData) {
      return false; // 마이그레이션할 데이터 없음
    }

    const schedules = JSON.parse(localData);
    if (!Array.isArray(schedules) || schedules.length === 0) {
      return false;
    }

    // 서버로 업로드
    const scheduleInputs: KoreanTeacherScheduleInput[] = schedules.map((s) => ({
      day: s.day,
      hour: s.hour,
      subject: s.subject,
      grade: s.grade || "",
      class_name: s.className || s.class_name || "",
      memo: s.memo || "",
      color: s.color || "#3b82f6",
    }));

    await bulkSaveKoreanSchedules(scheduleInputs);

    // 성공하면 localStorage 비움
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    console.log(`[Korean MyPage] Migrated ${schedules.length} schedules to server`);
    
    return true;
  } catch (error) {
    console.error("[Korean MyPage] Migration failed:", error);
    return false;
  }
}
