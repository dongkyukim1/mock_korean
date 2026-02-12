"use client";

import { useState, useEffect } from "react";
import { TeacherProfileCard } from "./TeacherProfileCard";
import { TodoCard } from "./TodoCard";
import { ScheduleCard } from "./ScheduleCard";
import { AssignmentStatusCard } from "./AssignmentStatusCard";
import { ReviewTestCard } from "./ReviewTestCard";
import { ClinicStudentsCard } from "./ClinicStudentsCard";
import { MessageSendCard } from "./MessageSendCard";
import { MessageInputPanel } from "./MessageInputPanel";
import { ExamScopeCard } from "./ExamScopeCard";
import { KOREAN_TEACHER_MOCK_DATA, ClassOption } from "./mock-data";
import { useTeacher } from "@/contexts/TeacherContext";
import { useAcademy } from "@/contexts/AcademyContext";
import { fetchClasses, Class } from "@/lib/api/classes";

export function KoreanTeacherMyPageView() {
  const mockData = KOREAN_TEACHER_MOCK_DATA;
  const { teacher, isLoading: isTeacherLoading } = useTeacher();
  const { selectedAcademyName } = useAcademy();
  const [message, setMessage] = useState("");
  const [classOptions, setClassOptions] = useState<ClassOption[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [isClassesLoading, setIsClassesLoading] = useState(true);

  // 학급 목록 API 호출
  useEffect(() => {
    const loadClasses = async () => {
      try {
        setIsClassesLoading(true);
        const fetchedClasses = await fetchClasses();
        setClasses(fetchedClasses);
        
        // 학급을 ClassOption 형태로 변환 (시간표, 과제현황 등에서 사용)
        const options: ClassOption[] = fetchedClasses.map((cls) => ({
          id: String(cls.id),
          schoolName: cls.name,
          grade: "",
          studentCount: cls.student_count || 0,
        }));
        
        setClassOptions(options);
      } catch (error) {
        console.error("Failed to load classes:", error);
        // API 연동 완료 - 에러 시 빈 배열 유지
        setClassOptions([]);
        setClasses([]);
      } finally {
        setIsClassesLoading(false);
      }
    };

    loadClasses();
  }, []);

  // API에서 가져온 학급 옵션 (목업 fallback 제거)
  const finalClassOptions = classOptions;

  const MAX_MESSAGE_LENGTH = 80;

  const handleSend = () => {
    const selectedTargets = mockData.messageTargets.filter((t) => t.selected);
    if (selectedTargets.length === 0) {
      alert("발송 대상을 선택해주세요.");
      return;
    }
    if (!message.trim()) {
      alert("메시지를 입력해주세요.");
      return;
    }
    alert(`${selectedTargets.length}명에게 메시지를 발송했습니다.`);
    setMessage("");
  };

  return (
    <div className="flex flex-col gap-2">
      {/* 상단: 좌측(프로필+시험범위 세로) | 우측(나의할일+시간표 / 과제+복습) */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-2">
        {/* 좌측 1칸: 프로필 → 시험 범위 세로 스택 */}
        <div className="flex flex-col gap-2">
          <TeacherProfileCard 
            teacherName={teacher?.name ? `${teacher.name} 선생님` : ""}
            academyName={selectedAcademyName || teacher?.academy_name || ""}
            classes={classes}
            isLoading={isTeacherLoading || isClassesLoading} 
          />
          <ExamScopeCard
            classes={classes}
            isLoading={isClassesLoading}
          />
        </div>

        {/* 우측 3칸: 상단(나의할일+시간표) + 하단(과제+복습) */}
        <div className="xl:col-span-3 flex flex-col gap-2">
          {/* 우측 상단: 나의 할 일(1) | 시간표(2) */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-2">
            <TodoCard />
            <div className="xl:col-span-2">
              <ScheduleCard />
            </div>
          </div>

          {/* 우측 하단: 과제 진행 현황 | 복습 테스트 현황 */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-2">
            <AssignmentStatusCard 
              assignmentStatus={mockData.assignmentStatus}
              classOptions={finalClassOptions} 
            />
            <ReviewTestCard 
              reviewTestData={mockData.reviewTestData} 
              classOptions={finalClassOptions} 
            />
          </div>
        </div>
      </div>

      {/* 하단: 클리닉 예정 학생 | 메시지 발송 | 메시지 입력 */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-2">
        <ClinicStudentsCard clinicStudents={mockData.clinicStudents} />
        <div className="xl:col-span-3 flex flex-col xl:flex-row gap-2">
          <div className="flex-1">
            <MessageSendCard 
              messageTargets={mockData.messageTargets} 
              classOptions={finalClassOptions}
              message={message}
              onMessageChange={setMessage}
              onSend={handleSend}
            />
          </div>
          <div className="xl:w-56 flex-shrink-0">
            <MessageInputPanel
              message={message}
              onMessageChange={setMessage}
              onSend={handleSend}
              maxLength={MAX_MESSAGE_LENGTH}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
