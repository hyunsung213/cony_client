"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// 관리용 비밀번호는 코드에 두지 않는다. 이전에 하드코딩했던 값은 주석 처리 후 값을 지웠다(git 기록에는 남아 있으니 비밀번호를 바꿔야 한다).
// const ACCESS_PASSWORD = "(삭제됨)";
// 비밀번호는 환경 변수 NEXT_PUBLIC_ACCESS_PASSWORD 로 주입한다. 값이 비어 있으면 아무도 들어올 수 없다.
const ACCESS_PASSWORD = process.env.NEXT_PUBLIC_ACCESS_PASSWORD ?? "";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [authorized, setAuthorized] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const savedAuth = sessionStorage.getItem("authorized");
    if (savedAuth === "true") {
      setAuthorized(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ACCESS_PASSWORD && input === ACCESS_PASSWORD) {
      setAuthorized(true);
      sessionStorage.setItem("authorized", "true");
    } else {
      setError("비밀번호가 틀렸습니다.");
      setTimeout(() => {
        router.push("/"); // mainPage로 이동
      }, 1000);
    }
  };

  if (!authorized) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <h2 className="text-xl font-bold">관리자 페이지 접근</h2>
        <form onSubmit={handleSubmit} className="flex flex-col w-64 gap-2">
          <Input
            type="password"
            placeholder="비밀번호 입력"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" className="w-full">
            입장
          </Button>
        </form>
      </div>
    );
  }

  return <>{children}</>;
}
