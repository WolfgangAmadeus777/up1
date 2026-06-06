"use client"

import { useEffect } from "react"

interface LoadingPageProps {
  onComplete: () => void
  duracao?: number
}

export default function LoadingPage({ onComplete, duracao = 2600 }: LoadingPageProps) {
  useEffect(() => {
    const t = setTimeout(() => onComplete(), duracao)
    return () => clearTimeout(t)
  }, [onComplete, duracao])

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <h1 className="text-[34px] font-black tracking-tight loading-fade">
        <span className="text-gray-900">cashno</span>
        <span className="text-[#22c55e]">pix</span>
      </h1>

      <div className="flex items-center gap-2 mt-4">
        <span className="w-2 h-2 rounded-full bg-[#22c55e] dot" style={{ animationDelay: "0ms" }} />
        <span className="w-2 h-2 rounded-full bg-[#22c55e] dot" style={{ animationDelay: "160ms" }} />
        <span className="w-2 h-2 rounded-full bg-[#22c55e] dot" style={{ animationDelay: "320ms" }} />
      </div>

      <style>{`
        .loading-fade { animation: loading-fade 0.6s ease-out both; }
        @keyframes loading-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .dot { animation: dot-bounce 1.2s ease-in-out infinite; }
        @keyframes dot-bounce { 0%, 60%, 100% { transform: translateY(0); opacity: 0.45; } 30% { transform: translateY(-6px); opacity: 1; } }
      `}</style>
    </main>
  )
}
