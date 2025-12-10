"use client";
import TailButton from "@/components/TailButton";
import TailInput from "@/components/TailInput";
import { supabase } from "@/supabase/client";
import { atom, useAtom } from "jotai";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import { RiNextjsLine } from "react-icons/ri";
const userAtom = atom<any>(null);
export default function Home() {
  const [user, setUser] = useAtom(userAtom);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session);
      }
    );
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [setUser]);

  useEffect(() => {
    if (user) { 
        router.push('/history');
    }
  }, [user, router]);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const email = emailRef.current?.value;
    const password = passwordRef.current?.value;
    if (!email || !password) {
      alert('이메일과 비밀번호를 입력해주세요.');
      setLoading(false);
      return;
    }
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        alert('로그인에 실패했습니다: ' + error.message);
      }
    } catch (err) {
      console.log(err);
      alert('로그인 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  }

  const handleSignUp = async () => {
    setLoading(true);
    const email = emailRef.current?.value;
    const password = passwordRef.current?.value;
    if (!email || !password) {
      alert('이메일과 비밀번호를 입력해주세요.');
      setLoading(false);
      return;
    }
    const origin = window.location.origin;
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${origin}`,
        },
      });
      if (error) {
        alert('회원가입에 실패했습니다: ' + error.message);
      } else {
        alert('회원가입 성공! 이메일을 확인하여 인증을 완료해주세요.');
      }
    } catch (error) {
      alert('회원가입 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }

  };

  return (
    <section className="bg-zinc-50 dark:bg-zinc-900">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <a href="#" className="flex items-center mb-6 text-2xl font-semibold text-zinc-900 dark:text-white">
          <RiNextjsLine className="text-5xl mr-2 text-yellow-400" />
          KDT03_NEXT
        </a>
        <div className="w-full bg-transparent rounded-lg shadow  md:mt-0 sm:max-w-md xl:p-0 dark:bg-transparent ">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-zinc-900 md:text-2xl dark:text-white">
              로그인
            </h1>
            <form className="space-y-4 md:space-y-6" onSubmit={handleLogin}>
              <div>
                <label htmlFor="email" className="block mb-2 text-sm font-medium text-zinc-900 dark:text-white">이메일</label>

                <TailInput
                  type="email"
                  name="email"
                  id="email"
                  placeholder="name@company.com"
                  required={true}
                  ref={emailRef}
                  className="bg-zinc-50 border border-zinc-300 text-zinc-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-zinc-800 dark:border-zinc-700 dark:placeholder-zinc-400 dark:text-white dark:focus:ring-yellow-500 dark:focus:border-yellow-500"
                />

              </div>
              <div>
                <label htmlFor="password" className="block mb-2 text-sm font-medium text-zinc-900 dark:text-white">비밀번호</label>

                <TailInput
                  type="password"
                  name="password"
                  id="password"
                  placeholder="••••••••"
                  required={true}
                  ref={passwordRef}
                  className="bg-zinc-50 border border-zinc-300 text-zinc-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-zinc-800 dark:border-zinc-700 dark:placeholder-zinc-400 dark:text-white dark:focus:ring-yellow-500 dark:focus:border-yellow-500"
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input id="remember" aria-describedby="remember" type="checkbox" className="w-4 h-4 border border-zinc-300 rounded bg-zinc-50 focus:ring-3 focus:ring-primary-300 dark:bg-zinc-700 dark:border-zinc-600 dark:focus:ring-primary-600 dark:ring-offset-zinc-800" required={true}></input>
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="remember" className="text-zinc-500 dark:text-zinc-300">이 기기 기억하기</label>
                  </div>
                </div>
                <a href="#" className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-500">비밀번호 찾기</a>
              </div>

              <div className="flex flex-row gap-5 justify-center w-full">
                <TailButton color="yellow" caption="로그인" className="w-45 rounded-lg text-sm px-5 py-2.5 text-center font-extrabold" disabled={loading} type="submit" ></TailButton>
                <TailButton color="yellow" caption="회원가입" onClick={handleSignUp} className="w-45 rounded-lg text-sm px-5 py-2.5 text-center font-extrabold" disabled={loading} type="button"></TailButton>
              </div>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
