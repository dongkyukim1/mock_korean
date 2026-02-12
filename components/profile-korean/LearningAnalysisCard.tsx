"use client";

import { Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
import { LearningAnalysisData } from "./mock-data";

interface LearningAnalysisCardProps {
  data: LearningAnalysisData;
  isLoading?: boolean;
}

// 차트 색상 정의
const COLORS = {
  grammar: "#3B82F6",    // 파랑 - 문법
  literature: "#F97316", // 주황 - 문학
  reading: "#9CA3AF",    // 회색 - 독서
};

/**
 * 학습 분석 카드 컴포넌트
 * 원형 차트로 문법/문학/독서 비율 표시
 * 
 * @param data - 학습 분석 데이터 (grammar, literature, reading 비율)
 * @param isLoading - 로딩 상태 (스켈레톤 표시)
 */
export function LearningAnalysisCard({ data, isLoading = false }: LearningAnalysisCardProps) {
  const chartData = [
    { name: "문법", value: data.grammar, color: COLORS.grammar },
    { name: "문학", value: data.literature, color: COLORS.literature },
    { name: "독서", value: data.reading, color: COLORS.reading },
  ];

  return (
    <Card className="aidu-card overflow-hidden h-full">
      <CardContent className="p-5">
        <h3 className="text-lg font-extrabold text-gray-700 mb-4">* 학습 분석</h3>
        
        <div className="h-72 w-full flex items-center justify-center">
          {isLoading ? (
            // 로딩 스켈레톤 - 원형 차트 모양
            <div className="flex flex-col items-center justify-center h-full">
              <div className="w-48 h-48 rounded-full bg-gray-200 animate-pulse flex items-center justify-center">
                <div className="w-28 h-28 rounded-full bg-white" />
              </div>
              <div className="flex gap-4 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-200 animate-pulse" />
                  <div className="w-8 h-4 bg-gray-200 rounded animate-pulse" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-200 animate-pulse" />
                  <div className="w-8 h-4 bg-gray-200 rounded animate-pulse" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-200 animate-pulse" />
                  <div className="w-8 h-4 bg-gray-200 rounded animate-pulse" />
                </div>
              </div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend
                  verticalAlign="bottom"
                  height={40}
                  formatter={(value) => (
                    <span className="text-sm font-medium text-gray-700 ml-1">{value}</span>
                  )}
                  iconType="square"
                  iconSize={14}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
