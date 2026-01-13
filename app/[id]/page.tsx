import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { use } from "react";

// 상세 페이지: 주소창의 id(예: 1)를 받아서 그 강사의 정보를 보여줌
export default async function InstructorDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // 1. 강사 정보 가져오기
  const { data: instructor } = await supabase
    .from('instructors')
    .select('*')
    .eq('id', id)
    .single();

  // 2. 그 강사의 교재 목록 가져오기
  const { data: items } = await supabase
    .from('items')
    .select('*')
    .eq('instructor_id', id);

  if (!instructor) return <div className="p-10">강사 정보를 찾을 수 없습니다.</div>;

  return (
    <div className="min-h-screen bg-white p-10">
      <div className="max-w-4xl mx-auto">
        
        {/* 상단 헤더 */}
        <div className="mb-8 pb-6 border-b border-gray-200">
            <Link href="/instructors" className="text-gray-500 hover:text-black font-medium no-underline inline-block mb-4">
            ← 강사 목록으로
            </Link>
            <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-gray-100 text-black text-xs font-bold rounded-full border border-gray-200">
                    {instructor.subject}
                </span>
                <span className="text-gray-500 font-medium">{instructor.company}</span>
            </div>
            <h1 className="text-4xl font-extrabold text-black mt-2">{instructor.name}</h1>
        </div>

        {/* 교재/강좌 리스트 영역 */}
        <h2 className="text-2xl font-bold text-black mb-6">
          📚 개설 강좌 & 집필 교재
        </h2>

        <div className="space-y-4">
          {items?.map((item: any) => (
            <div key={item.id} className="bg-white p-6 rounded-2xl border-2 border-gray-100 hover:border-black transition-colors group">
              <div className="mb-4">
                <span className="text-xs font-bold text-black bg-gray-100 border border-gray-200 px-2 py-0.5 rounded inline-block mb-2">
                  {item.category}
                </span>
                <h3 className="text-xl font-extrabold text-black">
                  {item.title}
                </h3>
              </div>

              {/* ▼ 버튼 디자인 변경된 부분 ▼ */}
              <div className="flex gap-3">
                {/* 1. 리뷰 보기 버튼 (요청하신 스크린샷 스타일 적용) */}
                <Link 
                  href={`/items/${item.id}`}
                  className="flex-1 bg-white border-2 border-gray-200 text-black py-3 rounded-xl text-sm font-bold hover:bg-black hover:text-white hover:border-black transition-colors text-center no-underline"
                >
                  리뷰 보기
                </Link>

                {/* 2. 리뷰 쓰기 버튼 (테마에 맞춰 검은색으로 통일) */}
                <Link 
                  href={`/review/${item.id}`}
                  className="flex-1 bg-black border-2 border-black text-white py-3 rounded-xl text-sm font-bold hover:bg-gray-800 hover:border-gray-800 transition-colors text-center no-underline"
                >
                  ✍️ 리뷰 쓰기
                </Link>
              </div>
               {/* ▲ 버튼 디자인 변경된 부분 끝 ▲ */}

            </div>
          ))}
          
          {items?.length === 0 && (
            <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
              아직 등록된 강좌가 없습니다.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}