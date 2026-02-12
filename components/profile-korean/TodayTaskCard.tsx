"use client";

import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Circle, FileText, ClipboardList } from "lucide-react";
import { TodayTask, TodayTest } from "./mock-data";

interface TodayTaskCardProps {
  tasks: TodayTask[];
  tests: TodayTest[];
  isLoading?: boolean;
}

// 로딩 스켈레톤 아이템 컴포넌트
function LoadingSkeletonItem() {
  return (
    <div className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-lg">
      <div className="w-5 h-5 bg-gray-200 rounded-full animate-pulse flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
        <div className="h-3 w-24 bg-gray-100 rounded animate-pulse mt-1" />
      </div>
      <div className="w-4 h-4 bg-gray-200 rounded animate-pulse flex-shrink-0" />
    </div>
  );
}

/**
 * 오늘의 과제 / 오늘의 테스트 카드 컴포넌트
 * 목업 이미지 기준: 세로로 배치 (과제 위, 테스트 아래)
 * 
 * @param tasks - 과제 목록 (API: /api/my-assignments/?subject=korean)
 * @param tests - 테스트 목록 (API: /api/student-quizzes/?subject=korean)
 * @param isLoading - 로딩 상태 (스켈레톤 표시)
 */
export function TodayTaskCard({ tasks, tests, isLoading = false }: TodayTaskCardProps) {
  return (
    <div className="space-y-3 h-full">
      {/* 오늘의 과제 */}
      <Card className="aidu-card overflow-hidden">
        <CardContent className="p-4">
          <h3 className="text-base font-extrabold text-gray-700 mb-3">* 오늘의 과제</h3>
          <div className="space-y-2">
            {isLoading ? (
              // 로딩 스켈레톤
              <>
                <LoadingSkeletonItem />
                <LoadingSkeletonItem />
              </>
            ) : tasks.length > 0 ? (
              tasks.map((task) => (
                <div 
                  key={task.id}
                  className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-lg hover:border-gray-200 hover:shadow-sm transition-all cursor-pointer"
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold ${task.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                      {task.title}
                    </div>
                    {task.description && (
                      <div className="text-xs text-gray-500 mt-0.5">
                        {task.description}
                      </div>
                    )}
                  </div>
                  <FileText className="w-4 h-4 text-blue-400 flex-shrink-0" />
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-gray-400 text-sm">
                오늘 할당된 과제가 없습니다
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* 오늘의 테스트 */}
      <Card className="aidu-card overflow-hidden">
        <CardContent className="p-4">
          <h3 className="text-base font-extrabold text-gray-700 mb-3">* 오늘의 테스트</h3>
          <div className="space-y-2">
            {isLoading ? (
              // 로딩 스켈레톤
              <>
                <LoadingSkeletonItem />
                <LoadingSkeletonItem />
              </>
            ) : tests.length > 0 ? (
              tests.map((test) => (
                <div 
                  key={test.id}
                  className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-lg hover:border-gray-200 hover:shadow-sm transition-all cursor-pointer"
                >
                  {test.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-orange-400 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold ${test.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                      {test.title}
                    </div>
                    {test.description && (
                      <div className="text-xs text-gray-500 mt-0.5">
                        {test.description}
                      </div>
                    )}
                  </div>
                  <ClipboardList className="w-4 h-4 text-orange-400 flex-shrink-0" />
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-gray-400 text-sm">
                오늘 예정된 테스트가 없습니다
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
