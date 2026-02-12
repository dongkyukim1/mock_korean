"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { MessageTarget, ClassOption } from "./mock-data";
import { useTeacher } from "@/contexts/TeacherContext";

interface MessageSendCardProps {
  messageTargets: MessageTarget[];
  classOptions: ClassOption[];
  message: string;
  onMessageChange: (message: string) => void;
  onSend: () => void;
}

export function MessageSendCard({ 
  messageTargets, 
  classOptions,
  message,
  onMessageChange,
  onSend
}: MessageSendCardProps) {
  const { teacher } = useTeacher();
  const [targets, setTargets] = useState(messageTargets);
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>("all");
  const [searchName, setSearchName] = useState("");

  const handleToggle = (targetId: string) => {
    setTargets((prev) =>
      prev.map((t) => (t.id === targetId ? { ...t, selected: !t.selected } : t))
    );
  };

  const filteredTargets = targets.filter((t) => {
    const classMatch = selectedClassFilter === "all" || t.className.includes(selectedClassFilter);
    const nameMatch = !searchName || t.name.includes(searchName);
    return classMatch && nameMatch;
  });

  return (
    <Card className="aidu-card overflow-hidden h-full">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-extrabold text-gray-700">메시지 발송</h3>
          <div className="flex items-center gap-2">
            <Select value={selectedClassFilter} onValueChange={setSelectedClassFilter}>
              <SelectTrigger className="text-xs h-8 w-24">
                <SelectValue placeholder="반 기준" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="text-xs">전체</SelectItem>
                {classOptions.map((option) => (
                  <SelectItem key={option.id} value={option.schoolName} className="text-xs">
                    {option.schoolName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="relative">
              <Input
                placeholder="이름 검색"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="text-xs h-8 w-28 pr-8"
              />
              <Search className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>
        </div>

        <div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="p-3 w-10"></th>
                <th className="p-3 text-center font-semibold">반</th>
                <th className="p-3 text-center font-semibold">이름</th>
              </tr>
            </thead>
            <tbody>
              {filteredTargets.map((target) => (
                <tr key={target.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    <Checkbox
                      checked={target.selected}
                      onCheckedChange={() => handleToggle(target.id)}
                    />
                  </td>
                  <td className="p-3 text-center">{target.className}</td>
                  <td className="p-3 text-center">{target.name}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredTargets.length === 0 && (
            <div className="text-center py-8 text-gray-400 text-sm">
              발송 대상이 없습니다
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
