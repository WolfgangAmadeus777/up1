"use client"

import { useEffect } from "react"
import PageHeader from "@/components/page-header"

interface RadarPageProps {
  nome: string
  saldo: string
  progresso?: number
  etapaAtual?: number
  onComplete?: () => void
}

export default function RadarPage({ nome, saldo, progresso = 15, etapaAtual, onComplete }: RadarPageProps) {
  useEffect(() => {
    const timer = setTimeout(() => onComplete?.(), 2000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <PageHeader nome={nome} saldo={saldo} progresso={progresso} etapaAtual={etapaAtual} />

      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-16 gap-6">
        {/* Radar circles */}
        <div className="relative flex items-center justify-center" style={{ width: 190, height: 190 }}>
          {[0, 24, 48, 72].map((inset) => (
            <div
              key={inset}
              className="absolute rounded-full border border-gray-200"
              style={{ inset }}
            />
          ))}

          {/* Sweep */}
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div className="radar-sweep absolute inset-0" />
          </div>

          {/* Spinner central */}
          <svg className="relative z-10 animate-spin text-[#4caf50]" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        </div>

        {/* Texto e barras animadas — igual à segunda foto */}
        <div className="w-full max-w-sm bg-gray-50 rounded-2xl px-5 py-4 border border-gray-100">
          <div className="flex items-start gap-2 mb-3">
            <span className="text-base mt-0.5">&#128269;</span>
            <p className="text-[13px] text-gray-600 font-semibold leading-snug">
              Estamos procurando mais avaliações para você, enquanto isso, aguarde um momento...
            </p>
          </div>
          {/* Barras de progresso animadas */}
          <div className="flex flex-col gap-2">
            <div className="h-[5px] w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#4caf50] rounded-full bar-anim" style={{ animationDuration: "1.8s" }} />
            </div>
            <div className="h-[5px] w-3/4 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#4caf50] rounded-full bar-anim" style={{ animationDuration: "2.4s", animationDelay: "0.3s" }} />
            </div>
          </div>
        </div>
      </main>

      <style>{`
        .radar-sweep {
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            transparent 250deg,
            rgba(76,175,80,0.05) 280deg,
            rgba(76,175,80,0.18) 340deg,
            rgba(76,175,80,0.05) 360deg
          );
          animation: radar-spin 2s linear infinite;
        }
        @keyframes radar-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .bar-anim {
          width: 0%;
          animation: bar-fill 2s ease-in-out infinite;
        }
        @keyframes bar-fill {
          0%   { width: 0%; }
          60%  { width: 100%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  )
}
