/**
 * 국어 선생님 마이페이지 목업 데이터
 * 학생 프론트엔드에 포함된 목업 데이터
 */

export interface TeacherProfile {
  academyName: string;
  teacherName: string;
  studentStats: {
    total: number;
    new: number;
    onLeave: number;
  };
}

export interface ScheduleItem {
  id: string;
  day: string;
  period: number;
  schoolName: string;
  grade: string;
}

export interface ClassOption {
  id: string;
  schoolName: string;
  grade: string;
  studentCount: number;
}

export interface AssignmentSet {
  type: '독서' | '문법';
  setCount: number;
  items: {
    title: string;
    performanceRate: number;
    correctRate: number;
  }[];
}

export interface AssignmentStatus {
  dateRange: string;
  sets: AssignmentSet[];
}

export interface ReviewTestData {
  week: number;
  score1: number;
  score2: number;
}

export interface ClinicStudent {
  id: string;
  no: number;
  className: string;
  name: string;
  memo: string;
}

export interface MessageTarget {
  id: string;
  className: string;
  name: string;
  selected: boolean;
}

export interface TodoItem {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
}

export interface KoreanTeacherMockData {
  profile: TeacherProfile;
  schedules: ScheduleItem[];
  classOptions: ClassOption[];
  assignmentStatus: AssignmentStatus;
  reviewTestData: ReviewTestData[];
  clinicStudents: ClinicStudent[];
  messageTargets: MessageTarget[];
  todoItems: TodoItem[];
}

export const KOREAN_TEACHER_MOCK_DATA: KoreanTeacherMockData = {
  profile: {
    academyName: 'AIDU 학원',
    teacherName: '이순신 선생님',
    studentStats: {
      total: 45,
      new: 3,
      onLeave: 2,
    },
  },
  schedules: [
    { id: 's1', day: '금', period: 1, schoolName: '학교', grade: '학년' },
    { id: 's2', day: '화', period: 2, schoolName: '학교', grade: '학년' },
    { id: 's3', day: '수', period: 2, schoolName: '학교', grade: '학년' },
    { id: 's4', day: '수', period: 3, schoolName: '학교', grade: '학년' },
    { id: 's5', day: '화', period: 4, schoolName: '학교', grade: '학년' },
    { id: 's6', day: '수', period: 4, schoolName: '학교', grade: '학년' },
    { id: 's7', day: '금', period: 3, schoolName: '언남고', grade: '1학년' },
    { id: 's8', day: '토', period: 2, schoolName: '학교', grade: '학년' },
    { id: 's9', day: '토', period: 4, schoolName: '학교', grade: '학년' },
    { id: 's10', day: '일', period: 2, schoolName: '학교', grade: '학년' },
    { id: 's11', day: '일', period: 4, schoolName: '학교', grade: '학년' },
  ],
  classOptions: [
    { id: 'c1', schoolName: '언남고', grade: '1학년', studentCount: 9 },
    { id: 'c2', schoolName: '숙명여고', grade: '2학년', studentCount: 12 },
  ],
  assignmentStatus: {
    dateRange: '01/26 ~ 01/27 12:00',
    sets: [
      {
        type: '독서',
        setCount: 13,
        items: [
          { title: '논증하며 토론하기 내신 대비 1', performanceRate: 70, correctRate: 85 },
        ],
      },
      {
        type: '문법',
        setCount: 12,
        items: [
          { title: '음운의 변동 내신 대비 2', performanceRate: 70, correctRate: 85 },
        ],
      },
    ],
  },
  reviewTestData: [
    { week: 1, score1: 80, score2: 60 },
    { week: 2, score1: 65, score2: 45 },
    { week: 3, score1: 70, score2: 85 },
    { week: 4, score1: 65, score2: 88 },
    { week: 5, score1: 75, score2: 89 },
  ],
  clinicStudents: [
    { id: 'cs1', no: 1, className: '언남고1', name: '도레미', memo: '' },
    { id: 'cs2', no: 2, className: '숙명여고2', name: '가나다', memo: '' },
  ],
  messageTargets: [
    { id: 'mt1', className: '언남고1', name: '도레미', selected: true },
    { id: 'mt2', className: '숙명여고2', name: '가나다', selected: true },
  ],

  // 나의 할 일
  todoItems: [
    {
      id: 'todo-1',
      title: '학생 과제 검토',
      description: '1학년 독서 문제 세트 13 검토',
      completed: false,
      dueDate: '2026-01-28',
    },
    {
      id: 'todo-2',
      title: '문법 문제 세트 생성',
      description: '음운의 변동 단원 문제 세트',
      completed: false,
      dueDate: '2026-01-30',
    },
    {
      id: 'todo-3',
      title: '학생 상담 일지 작성',
      description: '클리닉 예정 학생 상담 메모 정리',
      completed: true,
      dueDate: '2026-01-25',
    },
    {
      id: 'todo-4',
      title: '시험 범위 안내',
      description: '1학기 중간고사 범위 공지',
      completed: false,
      dueDate: '2026-02-01',
    },
  ],
};
