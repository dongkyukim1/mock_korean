"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Calendar, BookOpen } from "lucide-react";
import { ExamScopeInfo } from "./mock-data";

interface ExamScopeCardProps {
  examScope: ExamScopeInfo | null;
  isLoading?: boolean;
}

/**
 * 시험 범위 카드 컴포넌트
 * 학교, 시험명, 날짜, 범위 계층을 표시
 * API에서 데이터를 못 가져오면 빈 상태를 표시
 */
export function ExamScopeCard({ examScope, isLoading }: ExamScopeCardProps) {
  if (isLoading) {
    return (
      <Card className="aidu-card overflow-hidden h-full">
        <CardContent className="p-5">
          <h3 className="text-lg font-extrabold text-gray-700 mb-4">* 시험 범위</h3>
          <div className="animate-pulse space-y-3">
            <div className="h-10 bg-gray-200 rounded-xl" />
            <div className="h-16 bg-gray-200 rounded" />
            <div className="h-16 bg-gray-200 rounded" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!examScope) {
    return (
      <Card className="aidu-card overflow-hidden h-full">
        <CardContent className="p-5">
          <h3 className="text-lg font-extrabold text-gray-700 mb-4">* 시험 범위</h3>
          <div className="flex flex-col items-center justify-center py-8 text-gray-400">
            <BookOpen className="w-10 h-10 mb-3 text-gray-300" />
            <p className="text-sm">등록된 시험 범위가 없습니다.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // 실제 범위만 필터링 (빈 항목 제외)
  const validScopes = examScope.scopes.filter(
    (scope) => scope.chapterNumber || scope.chapterTitle
  );

  return (
    <Card className="aidu-card overflow-hidden h-full">
      <CardContent className="p-5">
        <h3 className="text-lg font-extrabold text-gray-700 mb-4">* 시험 범위</h3>
        
        {/* 학교 및 시험 정보 헤더 */}
        <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-3 mb-4 flex-wrap gap-3 border border-gray-100">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 bg-white rounded-lg text-sm font-bold text-gray-700 shadow-sm border border-gray-200">
              {examScope.schoolName}
            </span>
            <span className="text-sm font-bold text-gray-800">
              {examScope.examName}
            </span>
          </div>
          {examScope.dateRange && (
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-1.5 rounded-lg border border-gray-200">
              <Calendar className="w-4 h-4" />
              <span className="font-medium">{examScope.dateRange}</span>
            </div>
          )}
        </div>

        {/* 시험 범위 목록 - 스크롤 가능 */}
        <div className="space-y-4 max-h-[320px] overflow-y-auto pr-2">
          {validScopes.map((scope, index) => (
            <div key={index} className="border-l-3 border-l-4 border-blue-400 pl-4 py-1">
              {/* 대단원 */}
              <div className="flex items-center gap-2 text-gray-600 mb-1">
                <span className="text-blue-400 font-bold">•</span>
                <span className="font-semibold text-sm text-gray-500">{scope.chapterType}</span>
              </div>
              
              {/* 단원 번호 및 제목 */}
              {scope.chapterNumber && (
                <div className="text-gray-800 font-bold text-base mt-1">
                  {scope.chapterNumber}. {scope.chapterTitle}
                </div>
              )}
              
              {/* 소단원 목록 */}
              {scope.subItems && scope.subItems.length > 0 && (
                <div className="space-y-2 mt-3 ml-2">
                  {scope.subItems.map((subItem, subIndex) => (
                    <div key={subIndex} className="text-sm text-gray-600 leading-relaxed pl-3 border-l-2 border-gray-200">
                      {subItem.subNumber} {subItem.subTitle}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {validScopes.length === 0 && (
            <div className="text-center text-sm text-gray-400 py-4">
              범위 항목이 아직 없습니다.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
