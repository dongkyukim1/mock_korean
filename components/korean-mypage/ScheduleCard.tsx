"use client";

import { useState, useEffect, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Calendar,
  Clock,
  RefreshCw,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import {
  getKoreanSchedules,
  createKoreanSchedule,
  updateKoreanSchedule,
  deleteKoreanSchedule,
  migrateLocalStorageSchedules,
  type KoreanTeacherSchedule,
  type KoreanTeacherScheduleInput,
} from "@/lib/api";
import { useTeacher } from "@/contexts/TeacherContext";

const DAYS = ["월", "화", "수", "목", "금", "토", "일"];
const HOURS = Array.from({ length: 24 }, (_, i) => i);
const COLORS = [
  "#3b82f6", // blue
  "#10b981", // green
  "#f59e0b", // amber
  "#ef4444", // red
  "#8b5cf6", // purple
  "#ec4899", // pink
  "#06b6d4", // cyan
  "#14b8a6", // teal
];

export function ScheduleCard() {
  const { teacher } = useTeacher();
  const [schedules, setSchedules] = useState<KoreanTeacherSchedule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 모달 상태
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<KoreanTeacherSchedule | null>(null);
  const [formData, setFormData] = useState<KoreanTeacherScheduleInput>({
    day: "월",
    hour: 9,
    subject: "",
    grade: "",
    class_name: "",
    memo: "",
    color: COLORS[0],
  });
  const [isSaving, setIsSaving] = useState(false);

  // 스케줄 로드
  const loadSchedules = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // localStorage 마이그레이션 시도
      await migrateLocalStorageSchedules();

      const data = await getKoreanSchedules();
      setSchedules(data);
    } catch (err) {
      console.error("Failed to load schedules:", err);
      setError("스케줄을 불러오는데 실패했습니다.");

      // fallback to localStorage
      try {
        const saved = localStorage.getItem("teacher_schedules");
        if (saved) {
          const parsed = JSON.parse(saved);
          const converted = parsed.map((s: Record<string, unknown>, idx: number) => ({
            id: idx,
            day: s.day as string,
            hour: s.hour as number,
            subject: s.subject as string,
            grade: (s.grade as string) || "",
            class_name: (s.className as string) || (s.class_name as string) || "",
            memo: (s.memo as string) || "",
            color: (s.color as string) || "#3b82f6",
          }));
          setSchedules(converted);
          setError(null);
        }
      } catch {
        // ignore
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSchedules();
  }, []);

  // 요일별 그룹화
  const schedulesByDay = useMemo(() => {
    const grouped: Record<string, KoreanTeacherSchedule[]> = {};
    DAYS.forEach((day) => {
      grouped[day] = schedules
        .filter((s) => s.day === day)
        .sort((a, b) => a.hour - b.hour);
    });
    return grouped;
  }, [schedules]);

  // 오늘 요일
  const todayDayIndex = new Date().getDay();
  const todayDay = todayDayIndex === 0 ? "일" : DAYS[todayDayIndex - 1];

  // 시간 포맷
  const formatHour = (hour: number) => `${hour.toString().padStart(2, "0")}:00`;

  // 모달 열기 (추가)
  const handleOpenAddModal = (day?: string, hour?: number) => {
    setEditingSchedule(null);
    setFormData({
      day: day || "월",
      hour: hour ?? 9,
      subject: "",
      grade: "",
      class_name: "",
      memo: "",
      color: COLORS[0],
    });
    setIsModalOpen(true);
  };

  // 모달 열기 (편집)
  const handleOpenEditModal = (schedule: KoreanTeacherSchedule) => {
    setEditingSchedule(schedule);
    setFormData({
      day: schedule.day,
      hour: schedule.hour,
      subject: schedule.subject,
      grade: schedule.grade || "",
      class_name: schedule.class_name || "",
      memo: schedule.memo || "",
      color: schedule.color || COLORS[0],
    });
    setIsModalOpen(true);
  };

  // 저장
  const handleSave = async () => {
    if (!formData.subject.trim()) return;

    try {
      setIsSaving(true);
      if (editingSchedule) {
        await updateKoreanSchedule(editingSchedule.id, formData);
      } else {
        await createKoreanSchedule(formData);
      }
      setIsModalOpen(false);
      loadSchedules();
    } catch (err) {
      console.error("Failed to save schedule:", err);
      alert("저장에 실패했습니다. 같은 시간에 이미 스케줄이 있을 수 있습니다.");
    } finally {
      setIsSaving(false);
    }
  };

  // 삭제
  const handleDelete = async () => {
    if (!editingSchedule) return;
    if (!confirm("정말 삭제하시겠습니까?")) return;

    try {
      await deleteKoreanSchedule(editingSchedule.id);
      setIsModalOpen(false);
      loadSchedules();
    } catch (err) {
      console.error("Failed to delete schedule:", err);
    }
  };

  return (
    <>
      <Card className="aidu-card overflow-hidden h-full min-h-[400px]">
        <CardContent className="p-4 pb-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-extrabold text-gray-700">시간표</h3>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={loadSchedules}
                disabled={isLoading}
                className="h-7 px-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenAddModal()}
                className="h-7 px-2 text-xs"
              >
                <Plus className="w-3.5 h-3.5 mr-1" />
                추가
              </Button>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-[300px] text-red-400">
              <p className="text-sm font-medium">{error}</p>
              <Button variant="outline" size="sm" onClick={loadSchedules} className="mt-2">
                다시 시도
              </Button>
            </div>
          ) : schedules.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[300px] text-gray-400">
              <Calendar className="w-12 h-12 mb-3 opacity-50" />
              <p className="text-sm font-medium">등록된 스케줄이 없습니다</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenAddModal()}
                className="mt-2"
              >
                <Plus className="w-4 h-4 mr-1" />
                스케줄 추가
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto h-[350px]">
              <div className="grid grid-cols-7 gap-1">
                {/* 요일 헤더 */}
                {DAYS.map((day) => (
                  <div
                    key={day}
                    className={`text-center text-xs font-bold py-2 rounded-t ${
                      day === todayDay
                        ? "bg-blue-500 text-white"
                        : day === "토" || day === "일"
                          ? "bg-red-50 text-red-600"
                          : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {day}
                  </div>
                ))}

                {/* 각 요일의 스케줄 */}
                {DAYS.map((day) => (
                  <div
                    key={`schedules-${day}`}
                    className={`min-h-[280px] border rounded-b p-1 space-y-1 ${
                      day === todayDay
                        ? "border-blue-300 bg-blue-50/30"
                        : "border-gray-200"
                    }`}
                  >
                    {schedulesByDay[day].length === 0 ? (
                      <button
                        onClick={() => handleOpenAddModal(day)}
                        className="h-full w-full flex items-center justify-center hover:bg-gray-50 rounded transition-colors"
                      >
                        <Plus className="w-4 h-4 text-gray-300" />
                      </button>
                    ) : (
                      schedulesByDay[day].map((schedule) => (
                        <button
                          key={schedule.id}
                          onClick={() => handleOpenEditModal(schedule)}
                          className="w-full text-left rounded p-1.5 text-white text-xs hover:opacity-90 transition-opacity"
                          style={{ backgroundColor: schedule.color || "#3b82f6" }}
                        >
                          <div className="font-bold text-[10px] opacity-80">
                            {formatHour(schedule.hour)}
                          </div>
                          <div className="font-semibold truncate">
                            {schedule.subject}
                          </div>
                          {schedule.grade && (
                            <div className="text-[10px] opacity-90 truncate">
                              {schedule.grade}학년 {schedule.class_name}
                            </div>
                          )}
                        </button>
                      ))
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 추가/편집 모달 */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[450px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              {editingSchedule ? "스케줄 수정" : "새 스케줄 추가"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* 요일 & 시간 */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">요일 *</label>
                <Select
                  value={formData.day}
                  onValueChange={(v) => setFormData({ ...formData, day: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DAYS.map((day) => (
                      <SelectItem key={day} value={day}>
                        {day}요일
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">시간 *</label>
                <Select
                  value={String(formData.hour)}
                  onValueChange={(v) => setFormData({ ...formData, hour: Number(v) })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {HOURS.map((hour) => (
                      <SelectItem key={hour} value={String(hour)}>
                        {formatHour(hour)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* 과목 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">과목명 *</label>
              <Input
                placeholder="예: 국어, 문학, 독서"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>

            {/* 학년 & 반 */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">학년</label>
                <Input
                  placeholder="예: 1, 2, 3"
                  value={formData.grade || ""}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">반</label>
                <Input
                  placeholder="예: A반, 1반"
                  value={formData.class_name || ""}
                  onChange={(e) => setFormData({ ...formData, class_name: e.target.value })}
                />
              </div>
            </div>

            {/* 색상 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">색상</label>
              <div className="flex gap-2 flex-wrap">
                {COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setFormData({ ...formData, color })}
                    className={`w-8 h-8 rounded-lg transition-all ${
                      formData.color === color
                        ? "ring-2 ring-offset-2 ring-gray-900 scale-110"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* 메모 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">메모</label>
              <Textarea
                placeholder="수업 준비사항, 교재, 특이사항 등"
                value={formData.memo || ""}
                onChange={(e) => setFormData({ ...formData, memo: e.target.value })}
                rows={2}
              />
            </div>

            {/* 미리보기 */}
            {formData.subject && (
              <div className="p-3 rounded-lg border border-dashed border-gray-300 bg-gray-50">
                <div className="text-xs text-gray-500 mb-2">미리보기</div>
                <div
                  className="rounded-lg p-2 text-white text-sm"
                  style={{ backgroundColor: formData.color }}
                >
                  <div className="font-bold">{formData.subject}</div>
                  {formData.grade && (
                    <div className="text-xs opacity-90">
                      {formData.grade}학년 {formData.class_name}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          <DialogFooter className="gap-2">
            {editingSchedule && (
              <Button variant="destructive" onClick={handleDelete} className="mr-auto">
                <Trash2 className="w-4 h-4 mr-1" />
                삭제
              </Button>
            )}
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              <X className="w-4 h-4 mr-1" />
              취소
            </Button>
            <Button
              onClick={handleSave}
              disabled={!formData.subject.trim() || isSaving}
            >
              {isSaving ? "저장 중..." : editingSchedule ? "수정" : "추가"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
