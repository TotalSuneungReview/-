import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "수능 종합 리뷰",
  description: "수험생들을 위한 인강/교재 리뷰 플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      {/* min-h-screen과 flex 설정을 통해 내용이 짧아도 푸터가 항상 바닥에 붙도록 함 */}
      <body className="min-h-screen flex flex-col bg-white">
        
        {/* 메인 콘텐츠 영역 (남는 공간을 꽉 채움) */}
        <main className="flex-1">
          {children}
        </main>

        {/* ▼▼▼ 여기가 추가된 푸터(Footer) 영역입니다 ▼▼▼ */}
        <footer className="border-t border-gray-200 bg-gray-50 py-12 mt-auto">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* 왼쪽: 회사 정보 */}
              <div>
                <h2 className="font-extrabold text-black text-xl mb-3">Team Review</h2>
                <div className="text-sm text-gray-500 space-y-1">
                  <p><span className="font-bold text-gray-700">대표:</span> 황시윤</p>
                  <p><span className="font-bold text-gray-700">회사명:</span> Team Review</p>
                  <p>이메일: teamreview11@gmail.com</p>
                </div>
              </div>

              {/* 오른쪽: 이용약관 등 (모양만 잡아둠) */}
              <div className="flex flex-col md:items-end justify-center text-sm text-gray-400 gap-2">
                <div className="flex gap-4">
                  <span className="cursor-pointer hover:text-black transition-colors">서비스 소개</span>
                  <span className="cursor-pointer hover:text-black transition-colors">이용약관</span>
                  <span className="cursor-pointer hover:text-black font-bold transition-colors">개인정보처리방침</span>
                </div>
              </div>
            </div>

            {/* 하단 카피라이트 */}
            <div className="border-t border-gray-200 pt-6 text-xs text-gray-400 text-center md:text-left">
              Copyright © 2026 Team Review. All rights reserved.
            </div>
          </div>
        </footer>
        {/* ▲▲▲ 푸터 끝 ▲▲▲ */}

      </body>
    </html>
  );
}