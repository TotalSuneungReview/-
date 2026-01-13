import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default async function ItemDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Next.js 15+ 대응: params 비동기 처리
  const { id } = await params;

  // 1. 교재/강좌 정보 가져오기
  const { data: item } = await supabase
    .from('items')
    .select('*')
    .eq('id', id)
    .single();

  // 2. 이 교재에 달린 리뷰들 가져오기 (최신순 정렬)
  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('item_id', id)
    .order('created_at', { ascending: false });

  if (!item) return <div className="p-10">교재 정보를 찾을 수 없습니다.</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-10">
      <div className="max-w-4xl mx-auto">
        
        {/* 상단: 교재 정보 및 리뷰 쓰기 버튼 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8 flex justify-between items-center">
          <div>
            <span className="text-sm font-bold text-blue-600 block mb-1">{item.category}</span>
            <h1 className="text-3xl font-extrabold text-slate-900">{item.title}</h1>
          </div>
          <Link 
            href={`/review/${item.id}`}
            className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-700 transition"
          >
            ✍️ 나도 리뷰 쓰기
          </Link>
        </div>

        {/* 하단: 리뷰 리스트 */}
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          등록된 후기 <span className="text-blue-600">{reviews?.length || 0}</span>개
        </h2>

        <div className="space-y-4">
          {reviews?.map((review: any) => (
            <div key={review.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="font-bold text-slate-900 text-lg mr-2">{review.author_name}</span>
                  <span className="text-yellow-400 text-sm">
                    {"⭐".repeat(review.rating)}
                  </span>
                </div>
                <span className="text-slate-400 text-xs">
                  {new Date(review.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                {review.content}
              </p>
            </div>
          ))}

          {/* 리뷰가 하나도 없을 때 */}
          {reviews?.length === 0 && (
            <div className="text-center py-12 text-slate-400 bg-white rounded-xl border border-dashed border-slate-300">
              아직 작성된 리뷰가 없습니다. <br />
              첫 번째 리뷰의 주인공이 되어보세요!
            </div>
          )}
        </div>
        
        {/* 목록으로 돌아가기 */}
        <div className="mt-8 text-center">
             <Link href="/" className="text-slate-500 hover:text-slate-900 underline">
                ← 메인으로 돌아가기
             </Link>
        </div>

      </div>
    </div>
  );
}