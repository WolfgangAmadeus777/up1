"use client"

import { useEffect, useRef } from "react"

interface SaldoPopupProps {
  valor: string
  onClose: () => void
  autoClosems?: number
}

const DOTS = [
  { color: "#4caf50", top: "12%", left: "12%" },
  { color: "#ff9800", top: "8%",  left: "58%" },
  { color: "#2196f3", top: "16%", right: "10%" },
  { color: "#e91e63", top: "48%", left: "6%" },
  { color: "#9c27b0", top: "44%", right: "6%" },
  { color: "#ffd600", bottom: "20%", left: "14%" },
  { color: "#f44336", bottom: "16%", right: "14%" },
  { color: "#00bcd4", top: "68%", left: "8%" },
]

export default function SaldoPopup({ valor, onClose, autoClosems = 2500 }: SaldoPopupProps) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const t = setTimeout(() => onCloseRef.current(), autoClosems)
    return () => clearTimeout(t)
  }, [autoClosems])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/25 backdrop-blur-[3px]" />
      <div className="relative z-10 bg-white rounded-3xl shadow-2xl w-[290px] py-10 px-8 flex flex-col items-center popup-enter">
        {DOTS.map((d, i) => (
          <span
            key={i}
            className="absolute rounded-full w-2 h-2"
            style={{
              background: d.color,
              top: "top" in d ? d.top : undefined,
              bottom: "bottom" in d ? (d as {bottom:string}).bottom : undefined,
              left: "left" in d ? d.left : undefined,
              right: "right" in d ? (d as {right:string}).right : undefined,
            }}
          />
        ))}

        <div className="w-[78px] h-[78px] rounded-full bg-[#4caf50] flex items-center justify-center shadow-lg shadow-green-200 mb-5 check-pop">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h2 className="text-[22px] font-black text-gray-900 mb-1">Saldo atualizado!</h2>
        <p className="text-[13px] text-gray-400 font-semibold mb-3">Você recebeu:</p>
        <p className="text-[38px] font-black text-[#4caf50] leading-none tabular-nums">{valor}</p>
      </div>

      <style>{`
        .popup-enter { animation: popup-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both; }
        .check-pop   { animation: pop 0.38s 0.12s cubic-bezier(0.34,1.56,0.64,1) both; }
        @keyframes popup-in { from { transform: scale(0.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes pop       { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}</style>
    </div>
  )
}
