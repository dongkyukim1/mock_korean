"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ClinicStudent } from "./mock-data";
import { useTeacher } from "@/contexts/TeacherContext";

interface ClinicStudentsCardProps {
  clinicStudents: ClinicStudent[];
}

export function ClinicStudentsCard({ clinicStudents }: ClinicStudentsCardProps) {
  const { teacher } = useTeacher();
  const [students, setStudents] = useState(clinicStudents);

  const handleMemoClick = (studentId: string) => {
    const memo = prompt("상담 메모를 입력하세요:");
    if (memo !== null) {
      setStudents((prev) =>
        prev.map((s) => (s.id === studentId ? { ...s, memo } : s))
      );
    }
  };

  return (
    <Card className="aidu-card overflow-hidden h-full">
      <CardContent className="p-4">
        <h3 className="text-2xl font-extrabold text-gray-700 mb-4">클리닉 예정 학생</h3>
        
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-xs w-12 text-center">No</TableHead>
              <TableHead className="text-xs text-center">반</TableHead>
              <TableHead className="text-xs text-center">이름</TableHead>
              <TableHead className="text-xs text-center">상담 메모</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="text-xs text-center">{student.no}</TableCell>
                <TableCell className="text-xs text-center">{student.className}</TableCell>
                <TableCell className="text-xs text-center">{student.name}</TableCell>
                <TableCell className="text-xs text-center">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs h-7"
                    onClick={() => handleMemoClick(student.id)}
                  >
                    {student.memo || "입력하기"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {students.length === 0 && (
          <div className="text-center py-4 text-gray-400 text-xs">
            클리닉 예정 학생이 없습니다
          </div>
        )}
      </CardContent>
    </Card>
  );
}
