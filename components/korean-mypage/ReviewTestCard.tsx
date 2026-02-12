"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ReviewTestData, ClassOption } from "./mock-data";
import { useTeacher } from "@/contexts/TeacherContext";

interface ReviewTestCardProps {
  reviewTestData: ReviewTestData[];
  classOptions: ClassOption[];
}

export function ReviewTestCard({ 
  reviewTestData, 
  classOptions 
}: ReviewTestCardProps) {
  const { teacher } = useTeacher();
  const [selectedClass, setSelectedClass] = useState<string>(classOptions[0]?.id || "");
  const [searchName, setSearchName] = useState("");

  const chartData = reviewTestData.map((data) => ({
    name: `${data.week}회`,
    score1: data.score1,
    score2: data.score2,
  }));

  return (
    <Card className="aidu-card overflow-hidden h-full">
      <CardContent className="p-4 min-h-[500px]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-extrabold text-gray-700">복습 테스트 현황</h3>
          <div className="relative">
            <Input
              placeholder="이름 검색"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="text-sm h-9 w-32 pr-9"
            />
            <Search className="w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>
        
        <Select value={selectedClass} onValueChange={setSelectedClass}>
          <SelectTrigger className="mb-4 text-sm h-10">
            <SelectValue placeholder="반 선택" />
          </SelectTrigger>
          <SelectContent>
            {classOptions.map((option) => (
              <SelectItem key={option.id} value={option.id} className="text-sm">
                {option.schoolName} | {option.grade} ({option.studentCount}명)
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="h-[330px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 15, right: 15, left: -15, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12, fontWeight: 500 }} 
                axisLine={{ stroke: '#d1d5db', strokeWidth: 1 }}
              />
              <YAxis 
                domain={[0, 100]} 
                tick={{ fontSize: 12, fontWeight: 500 }} 
                axisLine={{ stroke: '#d1d5db', strokeWidth: 1 }}
              />
              <Tooltip 
                contentStyle={{ fontSize: 12, fontWeight: 500, border: '1px solid #e5e7eb', borderRadius: '6px' }}
                formatter={(value: number) => [`${value}점`, '']}
              />
              <Line 
                type="monotone" 
                dataKey="score1" 
                stroke="#f97316" 
                strokeWidth={3}
                dot={{ fill: '#f97316', strokeWidth: 2, r: 5 }}
                activeDot={{ r: 7 }}
              />
              <Line 
                type="monotone" 
                dataKey="score2" 
                stroke="#3b82f6" 
                strokeWidth={3}
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
