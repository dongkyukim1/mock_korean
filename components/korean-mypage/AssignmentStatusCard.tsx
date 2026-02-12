"use client";

import { useState, useEffect, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "lucide-react";
import { getAssignments, Assignment } from "@/lib/api/classes";
import { AssignmentStatus, ClassOption } from "./mock-data";
import { useTeacher } from "@/contexts/TeacherContext";

interface AssignmentStatusCardProps {
  assignmentStatus: AssignmentStatus; // 목업 데이터 (세트별 상세 정보)
  classOptions: ClassOption[];
}

export function AssignmentStatusCard({ 
  assignmentStatus,
  classOptions 
}: AssignmentStatusCardProps) {
  const { teacher } = useTeacher();
  const [selectedClass, setSelectedClass] = useState<string>(classOptions[0]?.id || "");
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 과제 목록 API 호출
  useEffect(() => {
    const loadAssignments = async () => {
      try {
        setIsLoading(true);
        const data = await getAssignments();
        setAssignments(data);
      } catch (error) {
        console.error("Failed to load assignments:", error);
        setAssignments([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadAssignments();
  }, []);

  // 과제 통계 계산 (API 데이터 기반)
  const stats = useMemo(() => {
    const total = assignments.length;
    const completed = assignments.filter(a => a.is_completed).length;
    const incomplete = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, incomplete, completionRate };
  }, [assignments]);

  return (
    <Card className="aidu-card overflow-hidden h-full">
      <CardContent className="p-4 max-h-[500px] overflow-y-auto">
        <h3 className="text-2xl font-extrabold text-gray-700 mb-4">과제 현황</h3>
        
        <Select value={selectedClass} onValueChange={setSelectedClass}>
          <SelectTrigger className="mb-4 text-sm h-10">
            <SelectValue placeholder="반 선택" />
          </SelectTrigger>
          <SelectContent>
            {classOptions.map((option) => (
              <SelectItem key={option.id} value={option.id} className="text-sm">
                {option.schoolName} {option.grade && `| ${option.grade}`} ({option.studentCount}명)
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold">• 과제 진행 현황</span>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium">{assignmentStatus.dateRange}</span>
                </div>
                {/* 미 완료 학생 보기 버튼 */}
                <Button 
                  variant="outline" 
                  className="text-xs h-7 px-3 border-gray-300 hover:bg-gray-50 whitespace-nowrap"
                  onClick={() => alert(`미완료 과제: ${stats.incomplete}건`)}
                >
                  미 완료 학생 보기
                </Button>
              </div>
            </div>

            {/* API 데이터 기반 통계 표시 */}
            {assignments.length > 0 && (
              <div className="bg-blue-50 rounded-lg p-3 mb-4">
                <div className="grid grid-cols-3 gap-2 text-center text-sm">
                  <div>
                    <div className="text-gray-600 text-xs">총 과제</div>
                    <div className="font-bold text-blue-700">{stats.total}건</div>
                  </div>
                  <div>
                    <div className="text-gray-600 text-xs">완료</div>
                    <div className="font-bold text-green-600">{stats.completed}건</div>
                  </div>
                  <div>
                    <div className="text-gray-600 text-xs">미완료</div>
                    <div className="font-bold text-orange-600">{stats.incomplete}건</div>
                  </div>
                </div>
                <div className="mt-2 text-center text-xs text-gray-500">
                  수행률: <span className="font-bold text-blue-600">{stats.completionRate}%</span>
                </div>
              </div>
            )}

            {/* 기존 목업 데이터 기반 세트별 상세 (API에서 제공 안하는 정보) */}
            {assignmentStatus.sets.map((set, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-red-500 font-bold text-base">
                    {set.type} 문제 세트 {set.setCount}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-3 text-sm text-gray-700 px-2 font-semibold">
                  <div></div>
                  <div className="text-center">수행률</div>
                  <div className="text-center">정답률</div>
                </div>

                {set.items.map((item, itemIndex) => (
                  <div 
                    key={itemIndex} 
                    className="grid grid-cols-3 gap-3 text-sm bg-gray-50 p-3 rounded-lg"
                  >
                    <div className="text-gray-800 font-medium">- {item.title}</div>
                    <div className="text-center font-bold text-gray-900">{item.performanceRate}%</div>
                    <div className="text-center font-bold text-gray-900">{item.correctRate}%</div>
                  </div>
                ))}
              </div>
            ))}

            {/* 과제가 없고 목업도 없을 때 */}
            {assignments.length === 0 && assignmentStatus.sets.length === 0 && (
              <div className="text-center py-8 text-gray-400">
                <p className="text-sm">배정된 과제가 없습니다.</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
