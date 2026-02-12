"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth, useUser } from "@/contexts/auth-context";
import { ProfileCard } from "./ProfileCard";
import { TodayTaskCard } from "./TodayTaskCard";
import { TodoCard } from "./TodoCard";
import { ExamScopeCard } from "./ExamScopeCard";
import { TextbookCard } from "./TextbookCard";
import { LearningAnalysisCard } from "./LearningAnalysisCard";
import { KOREAN_PROFILE_MOCK_DATA, type ProfileInfo, type LearningAnalysisData, type TodayTask, type TodayTest, type TodoItem } from "./mock-data";
import {
  fetchKoreanProfile,
  fetchKoreanAssignments,
  fetchKoreanDashboard,
  fetchKoreanQuizzes,
  fetchKoreanExamScope,
  type StudentProfileData,
  type AssignmentData,
  type DashboardData,
  type QuizData,
  type ExamScopeData,
} from "@/lib/api/korean";
import type { ExamScopeInfo, ExamScopeItem as MockExamScopeItem, ExamScopeSubItem as MockExamScopeSubItem } from "./mock-data";

// 로딩 상태 타입
interface LoadingState {
  profile: boolean;
  assignments: boolean;
  dashboard: boolean;
  quizzes: boolean;
  examScope: boolean;
}

/**
 * 국어 마이페이지 메인 레이아웃 컴포넌트
 * 
 * 목업 이미지 기반의 국어 전용 레이아웃:
 * - 상단: 프로필 | 오늘의 과제+테스트(세로) | 나의 할 일 | 시험 범위
 * - 하단: 나의 교과서 | 학습 분석
 * 
 * API 연동:
 * - ProfileCard: /api/student-profile/comprehensive/
 * - TodayTaskCard: /api/my-assignments/?subject=korean, /api/student-quizzes/?subject=korean
 * - LearningAnalysisCard: /api/main_dashboard/dashboard/?subject=korean
 * - TextbookCard: /api/v3/korean/category-nodes/
 * - TodoCard: 로컬스토리지 (lib/todo-storage.ts)
 * - ExamScopeCard: /api/v3/korean/student/exam-scope/
 */
export function KoreanProfileView() {
  const { getToken } = useAuth();
  const { user } = useUser();
  const mockData = KOREAN_PROFILE_MOCK_DATA;

  // 로딩 상태
  const [loading, setLoading] = useState<LoadingState>({
    profile: true,
    assignments: true,
    dashboard: true,
    quizzes: true,
    examScope: true,
  });

  // API 데이터 상태
  const [profileData, setProfileData] = useState<StudentProfileData | null>(null);
  const [assignmentsData, setAssignmentsData] = useState<AssignmentData[]>([]);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [quizzesData, setQuizzesData] = useState<QuizData[]>([]);
  const [examScopeData, setExamScopeData] = useState<ExamScopeData[] | null>(null);

  // 에러 상태
  const [errors, setErrors] = useState<Partial<Record<keyof LoadingState, string>>>({});

  // 데이터 로드 함수
  const loadData = useCallback(async () => {
    const token = await getToken();

    // 프로필 로드
    fetchKoreanProfile(token).then((res) => {
      console.log("[KoreanProfileView] fetchKoreanProfile response:", res);
      if (res.success && res.data) {
        console.log("[KoreanProfileView] profileData:", res.data);
        setProfileData(res.data);
      } else {
        console.error("[KoreanProfileView] profile error:", res.error);
        setErrors((prev) => ({ ...prev, profile: res.error || "프로필 로드 실패" }));
      }
      setLoading((prev) => ({ ...prev, profile: false }));
    });

    // 과제 로드
    fetchKoreanAssignments(token).then((res) => {
      if (res.success && res.data) {
        // Paginated response 처리: { results: [], count: N } 형태일 수 있음
        const data = res.data;
        if (Array.isArray(data)) {
          setAssignmentsData(data);
        } else if (data && typeof data === 'object' && 'results' in data && Array.isArray((data as { results: AssignmentData[] }).results)) {
          setAssignmentsData((data as { results: AssignmentData[] }).results);
        } else {
          setAssignmentsData([]);
        }
      } else {
        setErrors((prev) => ({ ...prev, assignments: res.error || "과제 로드 실패" }));
      }
      setLoading((prev) => ({ ...prev, assignments: false }));
    });

    // 대시보드 로드
    fetchKoreanDashboard(token).then((res) => {
      if (res.success && res.data) {
        setDashboardData(res.data);
      } else {
        setErrors((prev) => ({ ...prev, dashboard: res.error || "대시보드 로드 실패" }));
      }
      setLoading((prev) => ({ ...prev, dashboard: false }));
    });

    // 퀴즈(테스트) 로드
    fetchKoreanQuizzes(token).then((res) => {
      if (res.success && res.data) {
        setQuizzesData(res.data);
      } else {
        setErrors((prev) => ({ ...prev, quizzes: res.error || "테스트 로드 실패" }));
      }
      setLoading((prev) => ({ ...prev, quizzes: false }));
    });

    // 시험 범위 로드
    fetchKoreanExamScope(token).then((res) => {
      if (res.success && res.data) {
        // API 반환값이 배열 또는 paginated 응답일 수 있음
        const data = res.data;
        if (Array.isArray(data)) {
          setExamScopeData(data);
        } else {
          setExamScopeData([]);
        }
      } else {
        console.error("[KoreanProfileView] examScope error:", res.error);
        setExamScopeData([]);
      }
      setLoading((prev) => ({ ...prev, examScope: false }));
    });
  }, [getToken]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ============================================================
  // 데이터 변환 함수 (API → 컴포넌트 props)
  // ============================================================

  // ProfileCard용 데이터 변환 (과학 마이페이지와 동일한 방식)
  const getProfileInfo = (): ProfileInfo => {
    // API 데이터 + 인증 컨텍스트의 사용자 정보 사용
    const userName = profileData?.name || (user?.publicMetadata?.["학생_이름"] as string) || "학생";
    const userSchool = profileData?.school || (user?.publicMetadata?.["학교"] as string) || "";
    const userGrade = profileData?.grade || (user?.publicMetadata?.["학년"] as string) || "1";
    const academyName = profileData?.academy_name || "";
    
    // 반 정보: API classes 배열
    const classInfo = profileData?.classes?.[0]?.name || "";
    
    // 학교 + 학년 형식으로 표시 (예: "언남고 3학년")
    const displayClassName = userSchool ? `${userSchool} ${userGrade}학년` : classInfo;
    
    return {
      academyName: academyName,
      className: displayClassName,
      studentName: userName,
    };
  };

  // TodayTaskCard용 과제 데이터 변환
  const getTodayTasks = (): TodayTask[] => {
    if (assignmentsData.length === 0 && !loading.assignments) {
      // API 데이터 없으면 목업 사용
      return mockData.todayTasks;
    }
    return assignmentsData.map((a) => ({
      id: String(a.id),
      title: a.title || a.name || a.problem_set?.name || "과제",
      description: a.description,
      completed: a.completed ?? a.is_completed ?? a.status === "completed",
    }));
  };

  // TodayTaskCard용 테스트 데이터 변환
  const getTodayTests = (): TodayTest[] => {
    if (quizzesData.length === 0 && !loading.quizzes) {
      // API 데이터 없으면 목업 사용
      return mockData.todayTests;
    }
    return quizzesData.map((q) => ({
      id: String(q.id),
      title: q.title || q.name || q.quiz_set?.name || "테스트",
      description: q.description,
      completed: q.completed ?? q.is_completed ?? q.status === "completed",
    }));
  };

  // LearningAnalysisCard용 데이터 변환
  const getLearningAnalysis = (): LearningAnalysisData => {
    if (!dashboardData) {
      return mockData.learningAnalysis;
    }
    // API에서 category_stats 또는 직접 비율 필드 사용
    if (dashboardData.grammar_ratio !== undefined) {
      return {
        grammar: dashboardData.grammar_ratio,
        literature: dashboardData.literature_ratio ?? 0,
        reading: dashboardData.reading_ratio ?? 0,
      };
    }
    // category_stats에서 추출 (문법/문학/독서 카테고리 이름으로 찾기)
    if (dashboardData.category_stats && dashboardData.category_stats.length > 0) {
      const grammarStat = dashboardData.category_stats.find(
        (c) => c.category_name?.includes("문법")
      );
      const literatureStat = dashboardData.category_stats.find(
        (c) => c.category_name?.includes("문학")
      );
      const readingStat = dashboardData.category_stats.find(
        (c) => c.category_name?.includes("독서")
      );
      const total =
        (grammarStat?.solved_count || 0) +
        (literatureStat?.solved_count || 0) +
        (readingStat?.solved_count || 0);
      if (total > 0) {
        return {
          grammar: Math.round(((grammarStat?.solved_count || 0) / total) * 100),
          literature: Math.round(((literatureStat?.solved_count || 0) / total) * 100),
          reading: Math.round(((readingStat?.solved_count || 0) / total) * 100),
        };
      }
    }
    // 폴백: 목업 데이터
    return mockData.learningAnalysis;
  };

  // TodoCard용 데이터는 로컬스토리지에서 직접 로드하므로 여기서 처리 안 함
  const getTodoItems = (): TodoItem[] => {
    // TodoCard 컴포넌트에서 로컬스토리지 직접 사용
    return mockData.todoItems;
  };

  // ExamScopeCard용 데이터 변환 (API snake_case → 컴포넌트 camelCase)
  const getExamScopeInfo = (): ExamScopeInfo | null => {
    if (!examScopeData || examScopeData.length === 0) {
      return null;
    }
    // 첫 번째 활성 시험 범위 사용
    const scope = examScopeData[0];
    return {
      schoolName: scope.school_name,
      examName: scope.exam_name,
      dateRange: scope.date_range,
      scopes: (scope.scopes || []).map((item): MockExamScopeItem => ({
        chapterType: item.chapter_type,
        chapterNumber: item.chapter_number,
        chapterTitle: item.chapter_title,
        subItems: item.sub_items?.map((sub): MockExamScopeSubItem => ({
          subNumber: sub.sub_number,
          subTitle: sub.sub_title,
        })),
      })),
    };
  };

  return (
    <div className="space-y-5">
      {/* 상단 영역: 프로필(좁게) | 오늘의 과제+테스트 | 나의 할 일 | 시험 범위(넓게) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5">
        {/* 1열: 프로필 (2칸 - 좁게) */}
        <div className="xl:col-span-2">
          <ProfileCard profile={getProfileInfo()} isLoading={loading.profile} />
        </div>

        {/* 2열: 오늘의 과제 / 오늘의 테스트 (4칸 - 확장) */}
        <div className="xl:col-span-4">
          <TodayTaskCard
            tasks={getTodayTasks()}
            tests={getTodayTests()}
            isLoading={loading.assignments || loading.quizzes}
          />
        </div>

        {/* 3열: 나의 할 일 (2칸 - 축소) */}
        <div className="xl:col-span-2">
          <TodoCard items={getTodoItems()} />
        </div>

        {/* 4열: 시험 범위 (4칸 - 넓게) - API 연동 */}
        <div className="xl:col-span-4">
          <ExamScopeCard examScope={getExamScopeInfo()} isLoading={loading.examScope} />
        </div>
      </div>

      {/* 하단 영역: 나의 교과서 | 학습 분석 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* 좌측: 나의 교과서 (8칸 - 넓게) */}
        <div className="xl:col-span-8">
          <TextbookCard />
        </div>

        {/* 우측: 학습 분석 (4칸) */}
        <div className="xl:col-span-4">
          <LearningAnalysisCard data={getLearningAnalysis()} isLoading={loading.dashboard} />
        </div>
      </div>
    </div>
  );
}
