import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      
      {/* 1. 상단 헤더 */}
      <header className="w-full py-12 px-6 border-b border-gray-200">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold text-black mb-2 tracking-tight">
            💯 수능 종합 리뷰
          </h1>
          <p className="text-gray-600 text-lg">
             세상의 모든 수능 컨텐츠를 리뷰한다.
          </p>
        </div>
      </header>

      {/* 2. 메인 선택 버튼 영역 */}
      <main className="flex-1 flex items-center justify-center p-6 bg-white">
        
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* [왼쪽] 강사별 리뷰 버튼 */}
          {/* no-underline: 밑줄 제거, text-black: 글자 검정 강제 */}
          <Link href="/instructors" className="group block h-full no-underline text-black">
            <div className="h-full bg-gray-100 border-2 border-gray-200 rounded-3xl p-12 flex flex-col items-center justify-center text-center hover:bg-gray-200 hover:border-black hover:scale-[1.02] transition-all duration-300 cursor-pointer shadow-sm">
              <div className="text-6xl mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                👨‍🏫
              </div>
              <h2 className="text-3xl font-extrabold text-black mb-3 no-underline">
                강사별 리뷰
              </h2>
              <p className="text-gray-700 mb-8 text-lg font-medium no-underline">
                 1타 강사들의 강의력을 확인하세요.
              </p>
              <div className="px-8 py-3 bg-white border-2 border-gray-300 rounded-full text-black font-bold text-sm shadow-sm group-hover:bg-black group-hover:text-white group-hover:border-black transition-colors">
                강사 찾기 →
              </div>
            </div>
          </Link>

          {/* [오른쪽] 교재/N제 리뷰 버튼 */}
          <Link href="/books" className="group block h-full no-underline text-black">
            <div className="h-full bg-gray-100 border-2 border-gray-200 rounded-3xl p-12 flex flex-col items-center justify-center text-center hover:bg-gray-200 hover:border-black hover:scale-[1.02] transition-all duration-300 cursor-pointer shadow-sm">
              <div className="text-6xl mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                📚
              </div>
              <h2 className="text-3xl font-extrabold text-black mb-3 no-underline">
                교재/N제 리뷰
              </h2>
              <p className="text-gray-700 mb-8 text-lg font-medium no-underline">
                 교재 퀄리티와 난이도를 확인하세요.
              </p>
              <div className="px-8 py-3 bg-white border-2 border-gray-300 rounded-full text-black font-bold text-sm shadow-sm group-hover:bg-black group-hover:text-white group-hover:border-black transition-colors">
                교재 찾기 →
              </div>
            </div>
          </Link>

        </div>
      </main>

      
    </div>
  );
}