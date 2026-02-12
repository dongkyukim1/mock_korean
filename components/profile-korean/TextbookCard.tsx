"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/contexts/auth-context";
import { fetchKoreanCategoryNodes } from "@/lib/api/korean";
import type { V3CategoryNodeFlat } from "@/lib/api/science/types";

// 목업용 교과서 데이터 (API 폴백용)
interface TextbookSubSubChapter {
  title: string;
}

interface TextbookSubChapter {
  title: string;
  subItems?: TextbookSubSubChapter[];
}

interface TextbookUnit {
  title: string;
  subChapters: TextbookSubChapter[];
}

const MOCK_TEXTBOOK_DATA: TextbookUnit[] = [
  {
    title: '1. 함께 소통하는 기쁨',
    subChapters: [
      { 
        title: '문학으로 소통하기',
        subItems: [
          { title: '내가 사랑하는 사람_정호승' }
        ]
      },
      { title: '존중하고 배려하며 소통하기' },
    ]
  },
  {
    title: '2. 삶을 비추는 언어',
    subChapters: [
      { title: '올바른 발음과 표기' },
      { title: '다원화 사회에서의 바람직한 국어 생활' },
    ]
  },
];

/**
 * CategoryNode를 TextbookUnit 형태로 변환하는 헬퍼 함수
 */
function convertCategoryNodesToTextbook(
  nodes: V3CategoryNodeFlat[],
  moduleName?: string
): TextbookUnit[] {
  // 모듈 필터링 (선택한 모듈만)
  const moduleNodes = moduleName
    ? nodes.filter((n) => n.node_type === "module" && n.name.includes(moduleName))
    : nodes.filter((n) => n.node_type === "module");

  const moduleIds = new Set(moduleNodes.map((n) => n.id));

  // 상위단원 (upper_unit) 찾기
  const upperUnits = nodes.filter(
    (n) => n.node_type === "upper_unit" && n.parent && moduleIds.has(n.parent.id)
  );

  // 하위단원 (unit) 찾기
  const units = nodes.filter((n) => n.node_type === "unit");

  return upperUnits.map((upper, idx) => {
    // 해당 상위단원에 속하는 하위단원들
    const childUnits = units.filter((u) => u.parent?.id === upper.id);

    return {
      title: `${idx + 1}. ${upper.name}`,
      subChapters: childUnits.map((unit, unitIdx) => ({
        title: unit.name,
        // level 노드가 있다면 subItems로 추가 가능
        subItems: undefined,
      })),
    };
  });
}

/**
 * 나의 교과서 카드 컴포넌트
 * CategoryNode API 연동 (폴백: 목업 데이터)
 * 
 * API: /api/v3/korean/category-nodes/
 */
export function TextbookCard() {
  const { getToken } = useAuth();
  const [selectedModule, setSelectedModule] = useState<string>("공통국어1");
  const [categoryNodes, setCategoryNodes] = useState<V3CategoryNodeFlat[]>([]);
  const [modules, setModules] = useState<string[]>(["공통국어1", "공통국어2"]);
  const [isLoading, setIsLoading] = useState(true);

  // 데이터 로드
  const loadData = useCallback(async () => {
    setIsLoading(true);
    const token = await getToken();
    const result = await fetchKoreanCategoryNodes(token);
    
    if (result.success && result.data) {
      setCategoryNodes(result.data);
      // 모듈 목록 추출
      const moduleNames = result.data
        .filter((n) => n.node_type === "module")
        .map((n) => n.name);
      if (moduleNames.length > 0) {
        setModules(moduleNames);
        // 첫 번째 모듈 선택
        if (!moduleNames.includes(selectedModule)) {
          setSelectedModule(moduleNames[0]);
        }
      }
    }
    setIsLoading(false);
  }, [getToken, selectedModule]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // 선택된 모듈에 맞는 데이터 변환
  const textbookData = useMemo(() => {
    if (categoryNodes.length === 0) {
      return MOCK_TEXTBOOK_DATA;
    }
    const converted = convertCategoryNodesToTextbook(categoryNodes, selectedModule);
    return converted.length > 0 ? converted : MOCK_TEXTBOOK_DATA;
  }, [categoryNodes, selectedModule]);

  const handleModuleChange = (value: string) => {
    setSelectedModule(value);
  };

  return (
    <Card className="aidu-card overflow-hidden h-full">
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-extrabold text-gray-700">* 나의 교과서</h3>
          
          {/* 모듈 선택 드롭다운 */}
          <Select value={selectedModule} onValueChange={handleModuleChange}>
            <SelectTrigger className="w-36 h-10 text-sm font-medium border-gray-200">
              <SelectValue placeholder="모듈 선택" />
            </SelectTrigger>
            <SelectContent>
              {modules.map((module) => (
                <SelectItem key={module} value={module}>
                  {module}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 단원 목록 - 테이블 형태 (박스 구조, 외곽선은 흐리게) */}
        <div className="max-h-[360px] overflow-y-auto border border-gray-300 rounded-lg">
          {isLoading ? (
            // 로딩 스켈레톤
            <div className="space-y-0">
              {[1, 2].map((i) => (
                <div key={i} className={i < 2 ? "border-b-2 border-gray-600" : ""}>
                  <div className="px-4 py-3 border-b border-gray-300">
                    <div className="h-6 w-48 bg-gray-200 rounded animate-pulse" />
                  </div>
                  {[1, 2].map((j) => (
                    <div key={j} className="px-4 py-2.5 pl-8 border-b border-gray-300">
                      <div className="h-5 w-40 bg-gray-100 rounded animate-pulse" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            textbookData.map((unit, unitIndex) => (
              // 대단원 전체를 감싸는 wrapper - 마지막 대단원이 아니면 굵은 구분선 적용
              <div 
                key={unitIndex}
                className={unitIndex < textbookData.length - 1 ? "border-b-2 border-gray-600" : ""}
              >
                {/* 대단원 헤더 - 굵은 폰트, 기본 구분선 */}
                <div className="px-4 py-3 border-b border-gray-300">
                  <span className="font-bold text-gray-900 text-lg">
                    {unit.title}
                  </span>
                </div>

                {/* 소단원 목록 - 들여쓰기 */}
                {unit.subChapters.map((subChapter, subIndex) => (
                  <div key={subIndex}>
                    {/* 소단원 */}
                    <div className="px-4 py-2.5 pl-8 border-b border-gray-300">
                      <span className="text-gray-800 text-base">
                        ({subIndex + 1}) {subChapter.title}
                      </span>
                    </div>
                    
                    {/* 세부 항목이 있으면 추가 들여쓰기 */}
                    {subChapter.subItems && subChapter.subItems.map((detail, detailIndex) => (
                      <div 
                        key={detailIndex} 
                        className="px-4 py-2 pl-12 border-b border-gray-300"
                      >
                        <span className="text-gray-700 text-base">
                          * {detail.title}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
