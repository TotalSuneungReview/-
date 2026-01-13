"use client";

import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function InstructorListPage() {
  const [currentTab, setCurrentTab] = useState("국어");
  const [instructors, setInstructors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = ["국어", "수학", "영어", "사회", "과학"];
  
  // 보여줄 회사 순서 (원하는 대로 순서 바꾸셔도 됩니다)
  const companyOrder = ["메가스터디", "대성마이맥", "이투스", "시대인재", "EBSi"];

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await supabase
        .from('instructors')
        .select('*')
        .order('name');
      
      if (data) setInstructors(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  // 1. 현재 과목에 맞는 강사만 필터링
  const filteredBySubject = instructors.filter(
    (person) => person.subject === currentTab
  );

  // 2. 그 강사들을 "회사별"로 묶기 (데이터에 존재하는 회사만 추출)
  const companiesInCurrentTab = Array.from(new Set(filteredBySubject.map(p => p.company)));
  
  // 3. 지정한 순서대로 회사 정렬 (나머지는 뒤로)
  companiesInCurrentTab.sort((a, b) => {
    const idxA = companyOrder.indexOf(a);
    const idxB = companyOrder.indexOf(b);
    // 둘 다 순서 목록에 없으면 가나다순, 있으면 목록 순서대로
    if (idxA === -1 && idxB === -1) return a.localeCompare(b);
    if (idxA === -1) return 1;
    if (idxB === -1) return -1;
    return idxA - idxB;
  });

  return (
    <div className="min-h-screen bg-white p-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-6">
          <h1 className="text-3xl font-extrabold text-black">👨‍🏫 강사별 리뷰</h1>
          <Link href="/" className="text-gray-500 hover:text-black font-medium no-underline">
            ← 메인으로
          </Link>
        </div>

        {/* 탭 버튼 */}
        <div className="flex gap-2 mb-10 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setCurrentTab(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                currentTab === category
                  ? "bg-black text-white shadow-md transform scale-105"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {loading && <div className="text-center py-20 text-gray-400">데이터 로딩 중...</div>}

        {!loading && (
          <div className="space-y-12">
            {companiesInCurrentTab.length > 0 ? (
              companiesInCurrentTab.map((company) => {
                // 이 회사의 강사들만 뽑기
                const companyInstructors = filteredBySubject.filter(p => p.company === company);
                
                return (
                  <div key={company}>
                    {/* 회사 이름 섹션 헤더 */}
                    <h2 className="text-xl font-extrabold text-black mb-4 flex items-center gap-2">
                      🏢 {company} 
                      <span className="text-sm font-normal text-gray-400">
                        ({companyInstructors.length}명)
                      </span>
                    </h2>
                    
                    {/* 강사 카드 그리드 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {companyInstructors.map((person) => (
                        <div key={person.id} className="bg-white p-8 rounded-3xl border-2 border-gray-100 hover:border-black transition-colors shadow-sm group">
                          <div className="flex items-center justify-between mb-4">
                            <span className="px-3 py-1 bg-gray-100 text-black text-xs font-bold rounded-full border border-gray-200">
                              {person.subject}
                            </span>
                            <span className="text-gray-400 text-sm font-medium">{person.company}</span>
                          </div>
                          <h2 className="text-2xl font-bold text-black mb-2">{person.name}</h2>
                          <Link 
                            href={`/${person.id}`}
                            className="block w-full mt-6 py-3 bg-black text-center text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition no-underline"
                          >
                            강좌 목록 보기 →
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            ) : (
               <div className="text-center py-20 text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                아직 등록된 {currentTab} 강사가 없습니다. 😅
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}