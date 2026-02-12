"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  CheckCircle2,
  Circle,
  Calendar,
  Plus,
  Trash2,
  Pencil,
  RefreshCw,
} from "lucide-react";
import {
  getKoreanTodos,
  createKoreanTodo,
  updateKoreanTodo,
  deleteKoreanTodo,
  toggleKoreanTodo,
  type KoreanTeacherTodo,
  type KoreanTeacherTodoInput,
} from "@/lib/api";
import { useTeacher } from "@/contexts/TeacherContext";

export function TodoCard() {
  const { teacher } = useTeacher();
  const [todos, setTodos] = useState<KoreanTeacherTodo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 모달 상태
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<KoreanTeacherTodo | null>(null);
  const [formData, setFormData] = useState<KoreanTeacherTodoInput>({
    title: "",
    description: "",
    due_date: null,
  });
  const [isSaving, setIsSaving] = useState(false);

  // 투두 목록 로드
  const loadTodos = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getKoreanTodos();
      setTodos(data);
    } catch (err) {
      console.error("Failed to load todos:", err);
      setError("할 일 목록을 불러오는데 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // 모달 열기 (추가)
  const handleOpenAddModal = () => {
    setEditingTodo(null);
    setFormData({ title: "", description: "", due_date: null });
    setIsModalOpen(true);
  };

  // 모달 열기 (편집)
  const handleOpenEditModal = (todo: KoreanTeacherTodo) => {
    setEditingTodo(todo);
    setFormData({
      title: todo.title,
      description: todo.description || "",
      due_date: todo.due_date,
    });
    setIsModalOpen(true);
  };

  // 저장
  const handleSave = async () => {
    if (!formData.title.trim()) return;

    try {
      setIsSaving(true);
      if (editingTodo) {
        await updateKoreanTodo(editingTodo.id, formData);
      } else {
        await createKoreanTodo(formData);
      }
      setIsModalOpen(false);
      loadTodos();
    } catch (err) {
      console.error("Failed to save todo:", err);
    } finally {
      setIsSaving(false);
    }
  };

  // 삭제
  const handleDelete = async (id: number) => {
    if (!confirm("정말 삭제하시겠습니까?")) return;
    try {
      await deleteKoreanTodo(id);
      loadTodos();
    } catch (err) {
      console.error("Failed to delete todo:", err);
    }
  };

  // 완료 토글
  const handleToggle = async (id: number) => {
    try {
      await toggleKoreanTodo(id);
      loadTodos();
    } catch (err) {
      console.error("Failed to toggle todo:", err);
    }
  };

  // 날짜 포맷
  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <>
      <Card className="aidu-card overflow-hidden h-full min-h-[400px]">
        <CardContent className="p-4 pb-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-2xl font-extrabold text-gray-700">나의 할 일</h3>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={loadTodos}
                disabled={isLoading}
                className="h-7 px-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleOpenAddModal}
                className="h-7 px-2 text-xs"
              >
                <Plus className="w-3.5 h-3.5 mr-1" />
                추가
              </Button>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
          ) : error ? (
            <div className="text-center py-6 text-red-400 text-sm">
              {error}
              <Button variant="outline" size="sm" onClick={loadTodos} className="mt-2 block mx-auto">
                다시 시도
              </Button>
            </div>
          ) : (
            <div className="space-y-2 h-[350px] overflow-y-auto pr-1">
              {todos.length > 0 ? (
                todos.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-lg hover:border-gray-200 hover:shadow-sm transition-all group"
                  >
                    <button
                      onClick={() => handleToggle(item.id)}
                      className="flex-shrink-0"
                    >
                      {item.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-300 hover:text-gray-400" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-sm font-semibold ${
                          item.completed ? "text-gray-400 line-through" : "text-gray-800"
                        }`}
                      >
                        {item.title}
                      </div>
                      {item.description && (
                        <div className="text-xs text-gray-500 mt-0.5 truncate">
                          {item.description}
                        </div>
                      )}
                    </div>
                    {item.due_date && (
                      <div className="flex items-center gap-1 text-xs text-gray-500 flex-shrink-0 bg-gray-50 px-2 py-1 rounded">
                        <Calendar className="w-3 h-3" />
                        <span className="font-medium">{formatDate(item.due_date)}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenEditModal(item)}
                        className="h-6 w-6 p-0"
                      >
                        <Pencil className="w-3 h-3 text-gray-400" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(item.id)}
                        className="h-6 w-6 p-0"
                      >
                        <Trash2 className="w-3 h-3 text-red-400" />
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <p className="text-sm">등록된 할 일이 없습니다</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleOpenAddModal}
                    className="mt-2"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    할 일 추가
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* 추가/편집 모달 */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {editingTodo ? "할 일 수정" : "새 할 일 추가"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">제목 *</label>
              <Input
                placeholder="할 일 제목을 입력하세요"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">설명</label>
              <Textarea
                placeholder="설명을 입력하세요 (선택)"
                value={formData.description || ""}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">마감일</label>
              <Input
                type="date"
                value={formData.due_date || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    due_date: e.target.value || null,
                  })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              취소
            </Button>
            <Button
              onClick={handleSave}
              disabled={!formData.title.trim() || isSaving}
            >
              {isSaving ? "저장 중..." : editingTodo ? "수정" : "추가"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
