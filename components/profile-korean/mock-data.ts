/**
 * 국어 마이페이지 목업 데이터
 * 
 * 이 파일은 목업 데이터만 포함하며, 나중에 API 연동 시 쉽게 삭제/교체할 수 있습니다.
 * 삭제 시: 이 파일과 components/profile-korean/ 폴더 전체를 삭제하면 됩니다.
 */

// ============================================================
// 타입 정의
// ============================================================

export interface KoreanProfileMockData {
  profile: ProfileInfo;
  examScope: ExamScopeInfo;
  learningAnalysis: LearningAnalysisData;
  todayTasks: TodayTask[];
  todayTests: TodayTest[];
  todoItems: TodoItem[];
}

export interface ProfileInfo {
  academyName: string;
  className: string;
  studentName: string;
}

export interface ExamScopeInfo {
  schoolName: string;
  examName: string;
  dateRange: string;
  scopes: ExamScopeItem[];
}

export interface ExamScopeItem {
  chapterType: string;
  chapterNumber: string;
  chapterTitle: string;
  subItems?: ExamScopeSubItem[];
}

export interface ExamScopeSubItem {
  subNumber: string;
  subTitle: string;
}

export interface LearningAnalysisData {
  grammar: number;    // 문법 비율 (%)
  literature: number; // 문학 비율 (%)
  reading: number;    // 독서 비율 (%)
}

export interface TodayTask {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
}

export interface TodayTest {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
}

export interface TodoItem {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
}

// ============================================================
// 목업 데이터
// ============================================================

export const KOREAN_PROFILE_MOCK_DATA: KoreanProfileMockData = {
  // 프로필 정보 - API 연동 완료 (빈 값으로 유지)
  profile: {
    academyName: '',
    className: '',
    studentName: '',
  },

  // 시험 범위 정보
  examScope: {
    schoolName: '언남고',
    examName: '1학년 1학기 2차 시험',
    dateRange: '04/21 ~ 04/25',
    scopes: [
      {
        chapterType: '대단원',
        chapterNumber: '',
        chapterTitle: '',
        subItems: [],
      },
      {
        chapterType: '대단원',
        chapterNumber: '1',
        chapterTitle: '함께 소통하는 기쁨',
        subItems: [
          { subNumber: '(1)', subTitle: '문학으로 소통하기 - 내가 사랑하는 사람_정호승' },
          { subNumber: '(2)', subTitle: '존중하고 배려하며 소통하기' },
        ],
      },
      {
        chapterType: '대단원',
        chapterNumber: '',
        chapterTitle: '',
        subItems: [],
      },
      {
        chapterType: '대단원',
        chapterNumber: '4',
        chapterTitle: '마음을 움직이는 말과 글',
        subItems: [
          { subNumber: '(1)', subTitle: '문법 요소와 어휘의 표현 효과' },
        ],
      },
    ],
  },

  // 학습 분석 데이터 (문법, 문학, 독서 비율)
  learningAnalysis: {
    grammar: 35,    // 파랑
    literature: 40, // 주황
    reading: 25,    // 회색
  },

  // 오늘의 과제
  todayTasks: [
    {
      id: 'task-1',
      title: '공통국어1 1단원 문제 풀기',
      description: '문학으로 소통하기 - 기본 문제 15개',
      completed: false,
    },
    {
      id: 'task-2',
      title: '어휘 정리 노트 작성',
      description: '1단원 핵심 어휘 20개',
      completed: true,
    },
    {
      id: 'task-3',
      title: '문법 워크북 풀기',
      description: '음운 변동 단원 문제',
      completed: false,
    },
  ],

  // 오늘의 테스트
  todayTests: [
    {
      id: 'test-1',
      title: '1단원 쪽지 시험',
      description: '소요시간 15분 / 10문제',
      completed: false,
    },
    {
      id: 'test-2',
      title: '어휘력 테스트',
      description: '소요시간 10분 / 20문제',
      completed: true,
    },
  ],

  // 나의 할 일
  todoItems: [
    {
      id: 'todo-1',
      title: '오답노트 정리',
      description: '지난주 틀린 문제 복습',
      completed: false,
      dueDate: '2026-01-28',
    },
    {
      id: 'todo-2',
      title: '문학 작품 읽기',
      description: '정호승 시집 읽기',
      completed: false,
      dueDate: '2026-01-30',
    },
    {
      id: 'todo-3',
      title: '문법 개념 정리',
      description: '음운 변동 규칙 암기',
      completed: true,
      dueDate: '2026-01-25',
    },
    {
      id: 'todo-4',
      title: '독서록 작성',
      description: '이번 주 읽은 책 정리',
      completed: false,
      dueDate: '2026-02-01',
    },
  ],
};

// 기본 내보내기
export default KOREAN_PROFILE_MOCK_DATA;
