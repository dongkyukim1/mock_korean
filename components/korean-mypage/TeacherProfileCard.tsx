"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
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
import { Camera, MessageSquare, Users } from "lucide-react";
import { Class } from "@/lib/api/classes";

interface TeacherProfileCardProps {
  teacherName: string;
  academyName: string;
  classes: Class[];
  isLoading?: boolean;
}

export function TeacherProfileCard({ 
  teacherName, 
  academyName, 
  classes, 
  isLoading 
}: TeacherProfileCardProps) {
  const router = useRouter();
  // "all" = 전체 학급, 숫자 문자열 = 특정 학급 ID
  const [selectedClassId, setSelectedClassId] = useState<string>("all");

  // 선택된 학급의 학생 수 계산
  const studentCount = useMemo(() => {
    if (selectedClassId === "all") {
      // 전체: 모든 학급의 학생 수 합산
      return classes.reduce((sum, cls) => sum + (cls.student_count || 0), 0);
    }
    // 특정 학급 선택
    const selectedClass = classes.find((cls) => String(cls.id) === selectedClassId);
    return selectedClass?.student_count || 0;
  }, [selectedClassId, classes]);

  // 선택된 학급 이름
  const selectedClassName = useMemo(() => {
    if (selectedClassId === "all") return "전체";
    const selectedClass = classes.find((cls) => String(cls.id) === selectedClassId);
    return selectedClass?.name || "전체";
  }, [selectedClassId, classes]);

  return (
    <Card className="aidu-card">
      <CardContent className="p-4">
        <h3 className="text-lg font-extrabold text-gray-700 mb-3">프로필</h3>
        
        {/* 프로필 이미지 영역 - 원형 + 카메라 버튼 */}
        <div className="flex flex-col items-center mb-3">
          <div className="relative">
            {/* 원형 프로필 이미지 (회색 실루엣) */}
            <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden shadow-md">
              <svg 
                viewBox="0 0 100 100" 
                className="w-full h-full text-gray-100"
                fill="currentColor"
              >
                <circle cx="50" cy="35" r="18" />
                <ellipse cx="50" cy="85" rx="30" ry="25" />
              </svg>
            </div>
            {/* 카메라 버튼 */}
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center border-2 border-white hover:bg-gray-600 transition-colors shadow-md">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* 정보 영역 - 박스 스타일 */}
        <div className="space-y-2 mb-3">
          <div className="flex items-center gap-2 p-2 bg-white border border-gray-100 rounded-lg">
            <span className="text-blue-500 font-bold text-sm">•</span>
            {isLoading ? (
              <Skeleton className="h-4 w-24" />
            ) : (
              <span className="text-gray-800 font-semibold text-xs">{academyName}</span>
            )}
          </div>
          <div className="text-center mt-2 py-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
            {isLoading ? (
              <Skeleton className="h-4 w-32 mx-auto" />
            ) : (
              <span className="text-gray-900 font-bold text-sm">{teacherName}</span>
            )}
          </div>
        </div>

        {/* 학급 선택 드롭다운 */}
        <div className="mb-3">
          <label className="text-xs font-bold text-gray-700 mb-1 block">학급 선택</label>
          {isLoading ? (
            <Skeleton className="h-9 w-full" />
          ) : (
            <Select value={selectedClassId} onValueChange={setSelectedClassId}>
              <SelectTrigger className="w-full text-xs">
                <SelectValue placeholder="학급을 선택하세요" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체 ({classes.length}개 학급)</SelectItem>
                {classes.map((cls) => (
                  <SelectItem key={cls.id} value={String(cls.id)}>
                    {cls.name} ({cls.student_count || 0}명)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {/* 학생 현황 */}
        <div className="border border-gray-200 rounded-lg p-3 mb-3">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-gray-600" />
            <h4 className="text-xs font-bold text-gray-700">
              학생 현황 
              <span className="text-gray-500 font-normal ml-1">({selectedClassName})</span>
            </h4>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">총원:</span>
              {isLoading ? (
                <Skeleton className="h-5 w-16" />
              ) : (
                <span className="font-bold text-lg text-blue-600">{studentCount} 명</span>
              )}
            </div>
          </div>
          {/* 학급이 없을 때 안내 메시지 */}
          {!isLoading && classes.length === 0 && (
            <p className="text-xs text-gray-400 mt-2 text-center">
              등록된 학급이 없습니다.
            </p>
          )}
        </div>

        {/* 질문 게시판 버튼 */}
        <Button 
          variant="outline" 
          className="w-full text-xs"
          onClick={() => router.push("/faq")}
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          질문 게시판
        </Button>
      </CardContent>
    </Card>
  );
}
