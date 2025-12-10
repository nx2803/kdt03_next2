'use client'
import { useRef, useState, useTransition } from "react";
import { supabase } from "@/supabase/client";
import { useSetAtom } from 'jotai';
import { userAtom } from '@/AtomAuth';
import { useRouter } from 'next/navigation';
import TailInput from "@/components/TailInput";
import TailButton from "@/components/TailButton";
import { generateHistory } from "./actions";

import ReactMarkdown from 'react-markdown';

export default function HistoryPage() {
  const setUser = useSetAtom(userAtom);
  const [summary, setSummary] = useState('');
  const txt1Ref = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push('/');
  }

  const handleSearch = async () => {
    const region = txt1Ref.current?.value;
    if (!region) {
      alert('검색할 지역명을 입력해주세요.');
      return;
    }

    startTransition(async () => {
      const result = await generateHistory(region);
      if (result.ok && result.data) {
        setSummary(result.data);
      } else {
        alert(result.error || 'An unexpected error occurred.');
        setSummary('');
      }
    });
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-zinc-900 dark:bg-zinc-900 text-white">
      {/* 헤더 영역: 어두운 배경과 로그아웃 버튼 */}
      <div className="w-full flex flex-col justify-center items-center bg-zinc-800/50 shadow-lg py-6 px-4 mb-8">
        <div className="w-full max-w-4xl flex justify-end">
          <div className="w-32">
            <TailButton
              type="button"
              color="yellow"
              caption="로그아웃"
              onClick={handleLogout}
              className="font-extrabold"
            />
          </div>
        </div>
        
        <div className="w-full flex flex-col items-center justify-center text-center py-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-yellow-400">
            역사로 떠나는 <span className="text-white">시간 여행</span>
          </h1>
          <p className="text-zinc-400 text-base mt-2 font-light max-w-2xl">
            도시의 이름을 입력하고 과거의 숨겨진 이야기와 역사적 순간들을 현대적인 시각으로 탐험해보세요.
          </p>
        </div>
      </div>

      
      <div className="w-full max-w-xl flex items-center gap-2 px-4 mb-10">
        <div className="grow">
          <TailInput
            type="text"
            name="txt1"
            id="txt1"
            placeholder="예: 흰여울 마을, 40계단, 태종대 ..."
            ref={txt1Ref}
            className="dark:bg-zinc-800 dark:border-zinc-700 dark:text-white dark:focus:ring-yellow-500 dark:focus:border-yellow-500 w-full p-3.5 rounded"
          />
        </div>
        <div className="w-28 shrink-0">
          <TailButton
            type="button"
            color="yellow"
            caption={isPending ? '검색중...' : '검색'}
            onClick={handleSearch}
            disabled={isPending}
            className="font-extrabold"
          />
        </div>
      </div>

      
      <div className="w-full max-w-4xl mx-auto p-4 md:p-8">
        {isPending && (
          <div className="flex justify-center items-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-yellow-500"></div>
          </div>
        )}
        {summary && !isPending ? (
          <div className="bg-zinc-800 border border-yellow-500/30 rounded-xl shadow-2xl shadow-yellow-900/50 overflow-hidden my-4">
            <div className="p-8">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4 border-b border-yellow-400/50 pb-2">
                검색 결과: {txt1Ref.current?.value}
              </h2>
              <div className="text-base text-zinc-300 leading-relaxed space-y-4">
                <ReactMarkdown>{summary}</ReactMarkdown>
              </div>
            </div>
          </div>
        ) : (
            <div className="text-center py-10 text-zinc-500">
                지역을 검색하여 역사적 기록을 확인하십시오.
            </div>
        )}
      </div>
    </div>
  );
}