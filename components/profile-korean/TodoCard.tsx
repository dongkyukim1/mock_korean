"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Circle, Plus, Trash2, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import {
  fetchKoreanStudentTodos,
  createKoreanStudentTodo,
  toggleKoreanStudentTodo,
  deleteKoreanStudentTodo,
  type StudentTodoData,
} from "@/lib/api/korean";
import { TodoItem as MockTodoItem } from "./mock-data";

interface TodoCardProps {
  items: MockTodoItem[]; // 폴백용 목업 데이터
}

/**
 * 나의 할 일 카드 컴포넌트
 * 백엔드 API 기반 할 일 관리 (/api/v3/korean/student/todos/)
 * 
 * 기능:
 * - 백엔드에서 할 일 목록 로드
 * - 할 일 완료/미완료 토글
 * - 새 할 일 추가
 * - 할 일 삭제
 * 
 * @param items - 폴백용 목업 데이터 (API 오류 시)
 */
export function TodoCard({ items: mockItems }: TodoCardProps) {
  const { getToken } = useAuth();
  const [todos, setTodos] = useState<StudentTodoData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiSuccess, setApiSuccess] = useState(false); // API 성공 여부 추적
  const [isAddMode, setIsAddMode] = useState(false);
  const [newTodoContent, setNewTodoContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 백엔드에서 할 일 로드
  const loadTodos = useCallback(async () => {
    try {
      const token = await getToken();
      const res = await fetchKoreanStudentTodos(token);
      console.log("[TodoCard] fetchKoreanStudentTodos response:", res);
      if (res.success && res.data) {
        setTodos(res.data);
        setApiSuccess(true);
      } else {
        console.error("[TodoCard] API error:", res.error);
        setApiSuccess(false);
      }
    } catch (error) {
      console.error("[TodoCard] Failed to load todos:", error);
      setApiSuccess(false);
    } finally {
      setIsLoading(false);
    }
  }, [getToken]);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  // 완료 상태 토글
  const handleToggle = async (id: number) => {
    try {
      const token = await getToken();
      const res = await toggleKoreanStudentTodo(token, id);
      if (res.success && res.data) {
        setTodos((prev) =>
          prev.map((t) => (t.id === id ? res.data! : t))
        );
      }
    } catch (error) {
      console.error("Failed to toggle todo:", error);
    }
  };

  // 새 할 일 추가
  const handleAddTodo = async () => {
    if (newTodoContent.trim() && !isSubmitting) {
      setIsSubmitting(true);
      try {
        const token = await getToken();
        const res = await createKoreanStudentTodo(token, {
          title: newTodoContent.trim(),
        });
        if (res.success && res.data) {
          setTodos((prev) => [...prev, res.data!]);
          setNewTodoContent("");
          setIsAddMode(false);
        }
      } catch (error) {
        console.error("Failed to add todo:", error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // 할 일 삭제
  const handleDelete = async (id: number) => {
    try {
      const token = await getToken();
      const res = await deleteKoreanStudentTodo(token, id);
      if (res.success) {
        setTodos((prev) => prev.filter((t) => t.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  // Enter 키로 추가
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAddTodo();
    } else if (e.key === "Escape") {
      setIsAddMode(false);
      setNewTodoContent("");
    }
  };

  // 표시할 데이터 결정 (API 성공 시 API 데이터, 실패 시 목업)
  // API 성공하면 빈 배열이라도 목업 대신 빈 상태 표시
  const isUsingMock = !apiSuccess && !isLoading;
  const displayItems = isUsingMock ? mockItems : todos;

  return (
    <Card className="aidu-card overflow-hidden h-full">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-extrabold text-gray-700">* 나의 할 일</h3>
          <button
            onClick={() => setIsAddMode(!isAddMode)}
            className="w-6 h-6 flex items-center justify-center rounded-full bg-blue-50 hover:bg-blue-100 transition-colors"
          >
            <Plus className="w-4 h-4 text-blue-500" />
          </button>
        </div>

        {/* 새 할 일 추가 입력 */}
        {isAddMode && (
          <div className="mb-3">
            <input
              type="text"
              value={newTodoContent}
              onChange={(e) => setNewTodoContent(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="할 일을 입력하세요..."
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent"
              autoFocus
            />
            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => {
                  setIsAddMode(false);
                  setNewTodoContent("");
                }}
                className="px-3 py-1 text-xs text-gray-500 hover:text-gray-700"
              >
                취소
              </button>
              <button
                onClick={handleAddTodo}
                disabled={isSubmitting}
                className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
              >
                {isSubmitting && <Loader2 className="w-3 h-3 animate-spin" />}
                추가
              </button>
            </div>
          </div>
        )}

        <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
          {isLoading ? (
            // 로딩 스켈레톤
            Array.from({ length: 3 }).map((_, i) => (
              <div 
                key={i}
                className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-lg animate-pulse"
              >
                <div className="w-5 h-5 bg-gray-200 rounded-full flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                </div>
              </div>
            ))
          ) : displayItems.length > 0 ? (
            isUsingMock ? (
              // 목업 데이터 표시 (title, description 사용)
              mockItems.map((item) => (
                <div 
                  key={item.id}
                  className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-lg hover:border-gray-200 hover:shadow-sm transition-all cursor-pointer"
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold ${item.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                      {item.title}
                    </div>
                    {item.description && (
                      <div className="text-xs text-gray-500 mt-0.5">
                        {item.description}
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              // 백엔드 API 데이터 표시 (title 사용)
              todos.map((todo) => (
                <div 
                  key={todo.id}
                  className="group flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-lg hover:border-gray-200 hover:shadow-sm transition-all"
                >
                  <button
                    onClick={() => handleToggle(todo.id)}
                    className="flex-shrink-0"
                  >
                    {todo.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-300 hover:text-gray-400" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold ${todo.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                      {todo.title}
                    </div>
                    {todo.description && (
                      <div className="text-xs text-gray-500 mt-0.5">
                        {todo.description}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => handleDelete(todo.id)}
                    className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                  </button>
                </div>
              ))
            )
          ) : (
            <div className="text-center py-6 text-gray-400 text-sm">
              등록된 할 일이 없습니다
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
