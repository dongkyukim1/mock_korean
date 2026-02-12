"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  BarChart3,
  LogOut,
  UserCircle,
} from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Subject } from "@/types/subject";
import { SubjectSelector } from "@/components/SubjectSelector";
import Image from "next/image";
import { KoreanProfileView } from "@/components/profile-korean";

/**
 * 국어 마이페이지
 * /profile/korean 라우트
 * 
 * 국어 과목 전용 마이페이지 - API 연동 + 목업 폴백
 */
export default function KoreanProfilePage() {
  const { signOut } = useAuth();
  const router = useRouter();
  const [selectedSubject, setSelectedSubject] = useState<Subject>("korean");

  const handleLogout = async () => {
    try {
      await signOut();
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // 과목 변경 시 해당 페이지로 이동
  const handleSubjectChange = (subject: Subject) => {
    setSelectedSubject(subject);
    if (subject === "korean") {
      router.push("/profile/korean");
    } else {
      router.push("/profile");
    }
  };

  return (
    <div className="min-h-screen aidu-pattern-bg p-6">
      <div className="max-w-[1800px] mx-auto">
        {/* 헤더 - 상단 네비게이션 포함 */}
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <Link href="/subject/korean">
              <Button 
                variant="outline" 
                size="lg"
                className="h-12 w-12 rounded-xl border-2 border-gray-200 bg-white hover:border-[#d4638f] hover:bg-gradient-to-br hover:from-[#d4638f] hover:to-[#b446a8] transition-all duration-300 shadow-sm hover:shadow-md group p-0"
              >
                <ArrowLeft className="w-6 h-6 text-gray-700 group-hover:text-white transition-colors" strokeWidth={2.5} />
              </Button>
            </Link>
            <Image 
              src="/logo.png" 
              alt="Aidu Logo" 
              width={80}
              height={28}
              className="object-contain"
            />
            <div className="w-1.5 h-10 bg-gradient-to-b from-[#d4638f] to-[#b446a8] rounded-full shadow-sm"></div>
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">마이페이지</h1>
              <p className="text-xs text-gray-500 font-medium">내 정보와 학습 현황을 확인하세요</p>
            </div>
          </div>

          {/* 상단 네비게이션 버튼들 */}
          <div className="flex gap-3 items-center">
            {/* 과목 선택 드롭다운 */}
            <SubjectSelector
              currentSubject={selectedSubject}
              compact={true}
              onChange={handleSubjectChange}
            />
            
            <Link href="/report?subject=korean">
              <Button
                variant="outline"
                className="h-11 px-4 flex items-center gap-2 bg-white border-2 border-pink-100 text-gray-700 font-semibold hover:bg-gradient-to-r hover:from-[#d4638f] hover:to-[#b446a8] hover:text-white hover:border-[#d4638f] transition-all duration-300 shadow-sm hover:shadow-md text-sm group"
              >
                <BarChart3
                  className="w-4 h-4 text-blue-500 group-hover:text-white"
                  strokeWidth={2.5}
                />
                학습 리포트
              </Button>
            </Link>
            <Button
              variant="outline"
              className="h-11 px-4 flex items-center gap-2 bg-gradient-to-r from-[#d4638f] to-[#b446a8] text-white font-semibold border-2 border-[#d4638f] shadow-sm text-sm cursor-default"
            >
              <UserCircle
                className="w-4 h-4 text-white"
                strokeWidth={2.5}
              />
              마이페이지
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="h-11 px-4 flex items-center gap-2 bg-white border-2 border-pink-100 text-gray-700 font-semibold hover:bg-gradient-to-r hover:from-[#d4638f] hover:to-[#b446a8] hover:text-white hover:border-[#d4638f] transition-all duration-300 shadow-sm hover:shadow-md text-sm group"
            >
              <LogOut
                className="w-4 h-4 text-gray-500 group-hover:text-white"
                strokeWidth={2.5}
              />
              로그아웃
            </Button>
          </div>
        </div>

        {/* 국어 마이페이지 본문 */}
        <KoreanProfileView />
      </div>
    </div>
  );
}
