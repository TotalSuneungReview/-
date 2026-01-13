"use client";

import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useState, useEffect, use } from "react";

export default function ReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  const [itemTitle, setItemTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  const router = useRouter();

  useEffect(() => {
    const fetchItemName = async () => {
      const { data } = await supabase
        .from('items')
        .select('title')
        .eq('id', id)
        .single();
      
      if (data) setItemTitle(data.title);
    };
    fetchItemName();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await supabase
      .from('reviews')
      .insert([
        {
          item_id: id,
          author_name: author,
          rating: rating,
          content: content,
        },
      ]);

    if (error) {
      alert("에러가 났어요 ㅠㅠ");
      console.error(error);
    } else {
      alert("리뷰가 등록되었습니다!");
      router.back();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-10 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full border border-slate-200">
        <h1 className="text-2xl font-bold mb-6 text-center text-slate-900">
          📝 리뷰 쓰기
        </h1>
        
        {/* ▼ 교재 이름 박스 디자인 변경: 배경 회색, 글씨 완전 검정, 테두리 추가 */}
        <div className="bg-gray-100 text-black border border-gray-300 p-4 rounded-xl text-center font-extrabold text-lg mb-6">
          {itemTitle || "로딩 중..."}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* 1. 작성자 닉네임 */}
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-1">닉네임</label>
            <input 
              type="text" 
              required
              placeholder="예: 수능대박"
              className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-500 text-slate-900"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>

          {/* 2. 별점 선택 */}
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-1">별점</label>
            <select 
              className="w-full p-3 border border-slate-300 rounded-lg text-slate-900 font-medium"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              <option value="5">⭐⭐⭐⭐⭐ (5점 - 최고)</option>
              <option value="4">⭐⭐⭐⭐ (4점 - 좋음)</option>
              <option value="3">⭐⭐⭐ (3점 - 보통)</option>
              <option value="2">⭐⭐ (2점 - 별로)</option>
              <option value="1">⭐ (1점 - 최악)</option>
            </select>
          </div>

          {/* 3. 리뷰 내용 */}
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-1">후기 내용</label>
            <textarea 
              rows={5}
              required
              placeholder="이 강좌의 장단점을 솔직하게 적어주세요."
              className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-500 text-slate-900 resize-none"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          {/* 4. 제출 버튼 */}
          <button 
            type="submit" 
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition"
          >
            등록하기
          </button>
        </form>
      </div>
    </div>
  );
}