"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Plus,
  Trash2,
  Save,
  BookOpen,
  List,
  PenLine,
  Eye,
  ArrowLeft,
} from "lucide-react";
import type { Class } from "@/lib/api/classes";
import {
  getKoreanExamScopes,
  createKoreanExamScope,
  updateKoreanExamScope,
  deleteKoreanExamScope,
  type KoreanExamScope,
  type ExamScopeItem,
  type ExamScopeSubItem,
} from "@/lib/api/korean-mypage";

interface ExamScopeCardProps {
  classes: Class[];
  isLoading?: boolean;
}

type TabMode = "list" | "view" | "create" | "edit";

/**
 * 국어 시험 범위 카드
 * 탭으로 목록/조회/작성/수정 화면을 전환
 */
export function ExamScopeCard({ classes, isLoading }: ExamScopeCardProps) {
  const [selectedClassId, setSelectedClassId] = useState<number | null>(null);
  const [tab, setTab] = useState<TabMode>("list");
  const [examScopes, setExamScopes] = useState<KoreanExamScope[]>([]);
  const [selectedScope, setSelectedScope] = useState<KoreanExamScope | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // 편집 폼 상태
  const [schoolName, setSchoolName] = useState("");
  const [examName, setExamName] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [scopes, setScopes] = useState<ExamScopeItem[]>([]);

  // 목록 로드
  const loadExamScopes = useCallback(async (classId?: number) => {
    setIsFetching(true);
    try {
      const data = await getKoreanExamScopes(classId);
      setExamScopes(data);
    } catch (error) {
      console.error("시험 범위 로드 실패:", error);
      setExamScopes([]);
    } finally {
      setIsFetching(false);
    }
  }, []);

  const resetForm = () => {
    setSchoolName("");
    setExamName("");
    setDateRange("");
    setScopes([]);
    setSelectedScope(null);
  };

  // 폼에 기존 데이터 채우기
  const fillForm = (scope: KoreanExamScope) => {
    setSchoolName(scope.school_name);
    setExamName(scope.exam_name);
    setDateRange(scope.date_range);
    setScopes(scope.scopes || []);
    setSelectedScope(scope);
  };

  useEffect(() => {
    loadExamScopes(selectedClassId || undefined);
  }, [selectedClassId, loadExamScopes]);

  // 첫 번째 학급 자동 선택
  useEffect(() => {
    if (classes.length > 0 && !selectedClassId) {
      setSelectedClassId(classes[0].id);
    }
  }, [classes, selectedClassId]);

  // 탭 전환 핸들러
  const goToList = () => {
    setTab("list");
    resetForm();
    loadExamScopes(selectedClassId || undefined);
  };

  const goToCreate = () => {
    resetForm();
    setTab("create");
  };

  const goToView = (scope: KoreanExamScope) => {
    setSelectedScope(scope);
    setTab("view");
  };

  const goToEdit = (scope: KoreanExamScope) => {
    fillForm(scope);
    setTab("edit");
  };

  // 범위 항목 CRUD
  const addScopeItem = () => {
    setScopes([...scopes, { chapter_type: "대단원", chapter_number: "", chapter_title: "", sub_items: [] }]);
  };
  const removeScopeItem = (index: number) => {
    setScopes(scopes.filter((_, i) => i !== index));
  };
  const updateScopeItem = (index: number, field: keyof ExamScopeItem, value: string) => {
    const updated = [...scopes];
    updated[index] = { ...updated[index], [field]: value };
    setScopes(updated);
  };
  const addSubItem = (scopeIndex: number) => {
    const updated = [...scopes];
    if (!updated[scopeIndex].sub_items) updated[scopeIndex].sub_items = [];
    updated[scopeIndex].sub_items!.push({ sub_number: "", sub_title: "" });
    setScopes(updated);
  };
  const removeSubItem = (scopeIndex: number, subIndex: number) => {
    const updated = [...scopes];
    updated[scopeIndex].sub_items = updated[scopeIndex].sub_items?.filter((_, i) => i !== subIndex);
    setScopes(updated);
  };
  const updateSubItem = (scopeIndex: number, subIndex: number, field: keyof ExamScopeSubItem, value: string) => {
    const updated = [...scopes];
    if (updated[scopeIndex].sub_items?.[subIndex]) {
      updated[scopeIndex].sub_items![subIndex][field] = value;
    }
    setScopes(updated);
  };

  // 저장 (생성/수정)
  const handleSave = async () => {
    if (!selectedClassId) return;
    if (!schoolName.trim() || !examName.trim()) {
      alert("학교명과 시험명은 필수입니다.");
      return;
    }
    setIsSaving(true);
    try {
      const filteredScopes = scopes.filter((s) => s.chapter_number || s.chapter_title);
      const input = {
        class_model: selectedClassId,
        school_name: schoolName.trim(),
        exam_name: examName.trim(),
        date_range: dateRange.trim(),
        scopes: filteredScopes,
        is_active: true,
      };

      if (tab === "edit" && selectedScope) {
        await updateKoreanExamScope(selectedScope.id, input);
      } else {
        await createKoreanExamScope(input);
      }
      goToList();
    } catch (error) {
      console.error("시험 범위 저장 실패:", error);
      alert("시험 범위 저장에 실패했습니다.");
    } finally {
      setIsSaving(false);
    }
  };

  // 삭제
  const handleDelete = async (scope: KoreanExamScope) => {
    if (!confirm("시험 범위를 삭제하시겠습니까?")) return;
    try {
      await deleteKoreanExamScope(scope.id);
      goToList();
    } catch (error) {
      console.error("시험 범위 삭제 실패:", error);
      alert("시험 범위 삭제에 실패했습니다.");
    }
  };

  if (isLoading) {
    return (
      <Card className="bg-white rounded-2xl border border-gray-100 h-full">
        <CardContent className="p-5">
          <div className="animate-pulse space-y-3">
            <div className="h-5 bg-gray-200 rounded w-1/3" />
            <div className="h-10 bg-gray-200 rounded" />
            <div className="h-20 bg-gray-200 rounded" />
          </div>
        </CardContent>
      </Card>
    );
  }

  // ─── 탭 버튼 스타일 ───
  const tabBtn = (mode: TabMode, icon: React.ReactNode, label: string) => (
    <button
      onClick={() => {
        if (mode === "list") goToList();
        else if (mode === "create") goToCreate();
      }}
      className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
        tab === mode
          ? "bg-rose-50 text-rose-600"
          : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <Card className="bg-white rounded-2xl border border-gray-100 h-full">
      <CardContent className="p-5">
        {/* 헤더 + 탭 */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-rose-500" />
            <h3 className="text-base font-bold text-gray-800">시험 범위</h3>
          </div>
          <div className="flex items-center gap-1 bg-gray-50 rounded-lg p-0.5">
            {tabBtn("list", <List className="w-3.5 h-3.5" />, "목록")}
            {tabBtn("create", <PenLine className="w-3.5 h-3.5" />, "작성")}
          </div>
        </div>

        {/* 학급 선택 (목록/작성 탭에서만) */}
        {(tab === "list" || tab === "create") && (
          <div className="mb-3">
            <Select
              value={selectedClassId ? String(selectedClassId) : ""}
              onValueChange={(val) => setSelectedClassId(Number(val))}
            >
              <SelectTrigger className="w-full h-9 text-sm">
                <SelectValue placeholder="학급을 선택하세요" />
              </SelectTrigger>
              <SelectContent>
                {classes.map((cls) => (
                  <SelectItem key={cls.id} value={String(cls.id)}>
                    {cls.name}
                    {cls.student_count !== undefined && ` (${cls.student_count}명)`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* ═══ 목록 탭 ═══ */}
        {tab === "list" && (
          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {isFetching ? (
              <div className="text-sm text-gray-400 text-center py-6">로딩 중...</div>
            ) : examScopes.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen className="w-8 h-8 text-gray-200 mx-auto mb-2" />
                <p className="text-sm text-gray-400">등록된 시험 범위가 없습니다.</p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={goToCreate}
                  className="mt-2 text-xs text-rose-500 hover:text-rose-600"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  새로 만들기
                </Button>
              </div>
            ) : (
              examScopes.map((scope) => (
                <div
                  key={scope.id}
                  className="border border-gray-100 rounded-lg p-3 hover:bg-gray-50/80 transition-colors cursor-pointer group"
                  onClick={() => goToView(scope)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-white bg-rose-400 px-1.5 py-0.5 rounded">
                          {scope.school_name}
                        </span>
                        <span className="text-sm font-bold text-gray-800 truncate">
                          {scope.exam_name}
                        </span>
                        {scope.is_active && (
                          <span className="text-[10px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded font-medium">
                            활성
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        {scope.date_range && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {scope.date_range}
                          </span>
                        )}
                        <span>{scope.class_name}</span>
                        <span>{scope.scopes?.length || 0}개 항목</span>
                      </div>
                    </div>
                    <Eye className="w-4 h-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0 ml-2" />
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ═══ 조회 탭 ═══ */}
        {tab === "view" && selectedScope && (
          <div className="space-y-3">
            {/* 뒤로가기 */}
            <button
              onClick={goToList}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              목록으로
            </button>

            {/* 헤더 정보 */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-3 border border-gray-100">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-white rounded-lg text-xs font-bold text-gray-700 shadow-sm border border-gray-200">
                    {selectedScope.school_name}
                  </span>
                  <span className="text-sm font-bold text-gray-800">
                    {selectedScope.exam_name}
                  </span>
                </div>
                {selectedScope.date_range && (
                  <span className="flex items-center gap-1 text-xs text-gray-500 bg-white px-2 py-1 rounded-lg border border-gray-200">
                    <Calendar className="w-3 h-3" />
                    {selectedScope.date_range}
                  </span>
                )}
              </div>
              <div className="text-xs text-gray-400 mt-2">
                {selectedScope.class_name} · {selectedScope.teacher_name}
              </div>
            </div>

            {/* 범위 항목 */}
            <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
              {(selectedScope.scopes || []).map((scope, idx) => (
                <div key={idx} className="border-l-4 border-blue-400 pl-3 py-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-blue-500 bg-blue-50 px-1.5 py-0.5 rounded">
                      {scope.chapter_type}
                    </span>
                    {scope.chapter_number && (
                      <span className="text-sm font-bold text-gray-800">
                        {scope.chapter_number}. {scope.chapter_title}
                      </span>
                    )}
                  </div>
                  {scope.sub_items?.map((sub, subIdx) => (
                    <div key={subIdx} className="text-xs text-gray-500 ml-4 pl-2 border-l-2 border-gray-200 py-0.5">
                      {sub.sub_number} {sub.sub_title}
                    </div>
                  ))}
                </div>
              ))}
              {(!selectedScope.scopes || selectedScope.scopes.length === 0) && (
                <div className="text-center text-sm text-gray-400 py-4">범위 항목 없음</div>
              )}
            </div>

            {/* 액션 */}
            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
              <Button
                size="sm"
                onClick={() => goToEdit(selectedScope)}
                className="h-8 px-4 text-xs bg-rose-500 hover:bg-rose-600 text-white"
              >
                <PenLine className="w-3.5 h-3.5 mr-1" />
                수정
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(selectedScope)}
                className="h-8 px-3 text-xs text-red-500 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-3.5 h-3.5 mr-1" />
                삭제
              </Button>
            </div>
          </div>
        )}

        {/* ═══ 작성/수정 탭 (공통 폼) ═══ */}
        {(tab === "create" || tab === "edit") && (
          <div className="space-y-3">
            {/* 뒤로가기 */}
            <button
              onClick={goToList}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              목록으로
            </button>

            {/* 기본 정보 */}
            <div className="grid grid-cols-2 gap-2">
              <Input
                placeholder="학교명 (예: 언남고)"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                className="h-9 text-sm"
              />
              <Input
                placeholder="시험명 (예: 1학년 1학기 2차)"
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                className="h-9 text-sm"
              />
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <Input
                placeholder="시험 기간 (예: 04/21 ~ 04/25)"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="h-9 text-sm"
              />
            </div>

            {/* 범위 항목 */}
            <div className="border-t border-gray-100 pt-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">범위 항목</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={addScopeItem}
                  className="h-7 px-2 text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  항목 추가
                </Button>
              </div>

              <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                {scopes.map((scope, scopeIdx) => (
                  <div key={scopeIdx} className="border border-gray-100 rounded-lg p-3 bg-gray-50/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Input
                        placeholder="대단원"
                        value={scope.chapter_type}
                        onChange={(e) => updateScopeItem(scopeIdx, "chapter_type", e.target.value)}
                        className="h-7 text-xs font-medium text-blue-500 bg-blue-50 border-blue-100 w-[72px] px-2"
                      />
                      <Input
                        placeholder="번호"
                        value={scope.chapter_number}
                        onChange={(e) => updateScopeItem(scopeIdx, "chapter_number", e.target.value)}
                        className="h-7 text-xs w-16"
                      />
                      <Input
                        placeholder="단원 제목"
                        value={scope.chapter_title}
                        onChange={(e) => updateScopeItem(scopeIdx, "chapter_title", e.target.value)}
                        className="h-7 text-xs flex-1"
                      />
                      <button onClick={() => removeScopeItem(scopeIdx)} className="text-red-400 hover:text-red-600 p-1">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {scope.sub_items?.map((sub, subIdx) => (
                      <div key={subIdx} className="flex items-center gap-2 ml-6 mb-1">
                        <Input
                          placeholder="(1)"
                          value={sub.sub_number}
                          onChange={(e) => updateSubItem(scopeIdx, subIdx, "sub_number", e.target.value)}
                          className="h-7 text-xs w-14"
                        />
                        <Input
                          placeholder="소단원 제목"
                          value={sub.sub_title}
                          onChange={(e) => updateSubItem(scopeIdx, subIdx, "sub_title", e.target.value)}
                          className="h-7 text-xs flex-1"
                        />
                        <button onClick={() => removeSubItem(scopeIdx, subIdx)} className="text-red-300 hover:text-red-500 p-1">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => addSubItem(scopeIdx)}
                      className="ml-6 text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 mt-1"
                    >
                      <Plus className="w-3 h-3" />
                      소단원 추가
                    </button>
                  </div>
                ))}
                {scopes.length === 0 && (
                  <div className="text-center text-sm text-gray-400 py-4">
                    &quot;항목 추가&quot; 버튼을 눌러 범위를 입력하세요.
                  </div>
                )}
              </div>
            </div>

            {/* 액션 */}
            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
              <Button
                size="sm"
                onClick={handleSave}
                disabled={isSaving || !schoolName.trim() || !examName.trim()}
                className="h-8 px-4 text-xs bg-rose-500 hover:bg-rose-600 text-white"
              >
                <Save className="w-3.5 h-3.5 mr-1" />
                {isSaving ? "저장 중..." : tab === "edit" ? "수정" : "저장"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={goToList}
                className="h-8 px-3 text-xs text-gray-500 hover:text-gray-700"
              >
                취소
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
