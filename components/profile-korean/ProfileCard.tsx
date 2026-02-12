"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Camera } from "lucide-react";
import { ProfileInfo } from "./mock-data";

interface ProfileCardProps {
  profile: ProfileInfo;
  isLoading?: boolean;
}

/**
 * 프로필 카드 컴포넌트
 * 학원명, 반, 학생명을 표시하는 프로필 영역
 * 목업 이미지 기준: 원형 프로필 이미지 + 카메라 버튼
 * 
 * @param profile - 프로필 정보 (academyName, className, studentName)
 * @param isLoading - 로딩 상태 (스켈레톤 표시)
 */
export function ProfileCard({ profile, isLoading = false }: ProfileCardProps) {
  return (
    <Card className="aidu-card overflow-hidden h-full">
      <CardContent className="p-4">
        <h3 className="text-base font-extrabold text-gray-700 mb-4">* 프로필</h3>
        
        {/* 프로필 이미지 영역 - 원형 + 카메라 버튼 (크기 증가) */}
        <div className="flex flex-col items-center mb-4">
          <div className="relative">
            {/* 원형 프로필 이미지 (목업 기준: 회색 실루엣) - 더 크게 */}
            <div className="w-44 h-44 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden shadow-md">
              {/* 사람 실루엣 SVG */}
              <svg 
                viewBox="0 0 100 100" 
                className="w-full h-full text-gray-100"
                fill="currentColor"
              >
                {/* 머리 */}
                <circle cx="50" cy="35" r="18" />
                {/* 어깨/몸통 */}
                <ellipse cx="50" cy="85" rx="30" ry="25" />
              </svg>
            </div>
            {/* 카메라 버튼 - 우측 하단 (크기 증가) */}
            <button className="absolute bottom-2 right-2 w-11 h-11 bg-gray-500 rounded-full flex items-center justify-center border-2 border-white hover:bg-gray-600 transition-colors shadow-md">
              <Camera className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* 정보 영역 - 박스 스타일 */}
        <div className="space-y-2">
          {isLoading ? (
            // 로딩 스켈레톤
            <>
              <div className="flex items-center gap-2 p-2 bg-white border border-gray-100 rounded-lg">
                <span className="text-blue-500 font-bold text-sm">•</span>
                <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
              </div>
              <div className="flex items-center gap-2 p-2 bg-white border border-gray-100 rounded-lg">
                <span className="text-blue-500 font-bold text-sm">•</span>
                <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
              </div>
              <div className="flex justify-center mt-2 py-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
                <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
              </div>
            </>
          ) : (
            // 실제 데이터
            <>
              <div className="flex items-center gap-2 p-2 bg-white border border-gray-100 rounded-lg">
                <span className="text-blue-500 font-bold text-sm">•</span>
                <span className="text-gray-800 font-semibold text-xs">{profile.academyName}</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-white border border-gray-100 rounded-lg">
                <span className="text-blue-500 font-bold text-sm">•</span>
                <span className="text-gray-800 font-semibold text-xs">{profile.className}</span>
              </div>
              <div className="text-center mt-2 py-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
                <span className="text-gray-900 font-bold text-sm">{profile.studentName}</span>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
