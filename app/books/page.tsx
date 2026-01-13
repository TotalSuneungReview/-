"use client";

import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function BookListPage() {
  const [currentTab, setCurrentTab] = useState("국어");
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = ["국어", "수학", "영어", "사회", "과학"];
  const companyOrder = ["메가스터디", "대성마이맥", "이투스", "시대인재", "EBSi"];

  useEffect(() => {
    const fetchData = async () => {
      // instructors에서 company 정보도 꼭 가져와야 합니다!
      const { data } = await supabase
        .from('items')
        .select('*, instructors(name, subject, company)')
        .order('created_at', { ascending: false });
      
      if (data) setItems(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const filteredBySubject = items.filter(
    (item) => item.instructors?.subject === currentTab
  );

  // 회사별 그룹핑 로직 (강사 페이지와 동일)
  const companiesInCurrentTab = Array.from(new Set(filteredBySubject.map(item => item.instructors?.company))).filter(Boolean);

  companiesInCurrentTab.sort((a, b) => {
    const idxA = companyOrder.indexOf(a);
    const idxB = companyOrder.indexOf(b);
    if (idxA === -1 && idxB === -1) return a.localeCompare(b);
    if (idxA === -1) return 1;
    if (idxB === -1) return -1;
    return idxA - idxB;
  });

  return (
    <div className="min-h-screen bg-white p-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-6">
          <h1 className="text-3xl font-extrabold text-black">📚 모든 교재/N제 리뷰</h1>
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
                const companyItems = filteredBySubject.filter(item => item.instructors?.company === company);

                return (
                  <div key={company}>
                    <h2 className="text-xl font-extrabold text-black mb-4 flex items-center gap-2">
                      🏢 {company} 
                      <span className="text-sm font-normal text-gray-400">
                         ({companyItems.length}권)
                      </span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {companyItems.map((item) => (
                        <div key={item.id} className="bg-white p-6 rounded-2xl border-2 border-gray-100 flex justify-between items-center hover:border-black transition-colors group">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xs font-bold text-black bg-gray-100 border border-gray-200 px-2 py-0.5 rounded">
                                {item.category}
                              </span>
                              <span className="text-xs text-gray-600 font-bold">
                                {item.instructors?.subject} {item.instructors?.name}
                              </span>
                            </div>
                            <h3 className="text-xl font-extrabold text-black">{item.title}</h3>
                          </div>
                          <Link 
                            href={`/items/${item.id}`}
                            className="bg-white border-2 border-gray-200 text-black px-5 py-2 rounded-xl text-sm font-bold hover:bg-black hover:text-white hover:border-black transition-colors no-underline whitespace-nowrap"
                          >
                            리뷰 보기
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-20 text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                아직 등록된 {currentTab} 교재가 없습니다. 😅
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}