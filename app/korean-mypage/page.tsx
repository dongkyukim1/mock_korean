"use client";

import { KoreanTeacherMyPageView } from "@/components/korean-mypage/KoreanTeacherMyPageView";

export default function KoreanMyPage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">마이페이지</h1>
      <KoreanTeacherMyPageView />
    </div>
  );
}
