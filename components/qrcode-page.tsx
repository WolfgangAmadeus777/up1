"use client"

import { useEffect, useRef, useState } from "react"
import { QRCodeSVG } from "qrcode.react"

interface QrCodePageProps {
  nome?: string
  saldo?: string
  progresso?: number
  valorRecebido?: string
  onComplete?: () => void
}

export default function QrCodePage({ valorRecebido = "R$ 155,46", onComplete }: QrCodePageProps) {
  const [showToast, setShowToast] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const somTocadoRef = useRef(false)

  const tocarSomDinheiro = () => {
    if (somTocadoRef.current) return
    somTocadoRef.current = true
    try {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext
      if (!Ctx) return
      const ctx = new Ctx()
      const now = ctx.currentTime
      // "Cha-ching" de caixa registradora: duas notas brilhantes em sequência
      const notas = [
        { freq: 1318.5, start: 0, dur: 0.16 }, // E6
        { freq: 1567.98, start: 0.08, dur: 0.32 }, // G6
      ]
      notas.forEach(({ freq, start, dur }) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = "triangle"
        osc.frequency.setValueAtTime(freq, now + start)
        gain.gain.setValueAtTime(0.0001, now + start)
        gain.gain.exponentialRampToValueAtTime(0.28, now + start + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now + start)
        osc.stop(now + start + dur + 0.05)
      })
      setTimeout(() => ctx.close(), 800)
    } catch {
      // silencioso se o navegador bloquear áudio
    }
  }

  useEffect(() => {
    const t1 = setTimeout(() => {
      setShowToast(true)
      tocarSomDinheiro()
    }, 900)
    const t2 = setTimeout(() => setShowPopup(true), 2200)
    const t3 = setTimeout(() => onComplete?.(), 4200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onComplete])

  return (
    <div className="min-h-screen bg-[#4caf50] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Toast notificação no topo */}
      <div
        className={`absolute top-5 left-1/2 w-[90%] max-w-sm toast-anim ${
          showToast ? "toast-show" : "toast-hide"
        }`}
      >
        <div className="bg-white rounded-2xl shadow-[0_10px_30px_-8px_rgba(0,0,0,0.35)] ring-1 ring-black/5 px-4 py-3 flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-[#e8f7ec] flex items-center justify-center flex-shrink-0">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2e9c4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="6" width="20" height="12" rx="2" />
              <circle cx="12" cy="12" r="2.5" />
              <path d="M6 12h.01M18 12h.01" />
            </svg>
          </div>
          <div className="flex-1 leading-tight">
            <p className="text-[10.5px] tracking-[0.08em] text-gray-400 font-black uppercase">
              Novo valor recebido
            </p>
            <p className="text-[20px] font-black text-[#2e9c4a] tabular-nums">+ R$ 93,27</p>
          </div>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 self-start mt-1">
            <span className="w-2 h-2 rounded-full bg-[#2e9c4a] animate-pulse" />
            agora
          </span>
        </div>
      </div>

      {/* Texto escaneando + barra */}
      <div className="w-full max-w-[300px] mb-5">
        <p className="text-center text-[13px] text-white/90 font-semibold mb-2">Escaneando...</p>
        <div className="h-[6px] w-full bg-white/30 rounded-full overflow-hidden">
          <div className="scan-progress h-full bg-white rounded-full" />
        </div>
      </div>

      {/* Card QR */}
      <div className="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-[300px]">
        <div className="relative mx-auto" style={{ width: 220, height: 220 }}>
          <span className="absolute top-0 left-0 w-8 h-8 border-t-[3px] border-l-[3px] border-gray-900 rounded-tl z-10" />
          <span className="absolute top-0 right-0 w-8 h-8 border-t-[3px] border-r-[3px] border-gray-900 rounded-tr z-10" />
          <span className="absolute bottom-0 left-0 w-8 h-8 border-b-[3px] border-l-[3px] border-gray-900 rounded-bl z-10" />
          <span className="absolute bottom-0 right-0 w-8 h-8 border-b-[3px] border-r-[3px] border-gray-900 rounded-br z-10" />

          <div className="absolute inset-5 flex items-center justify-center">
            <QRCodeSVG value="https://cashnopix.com/cashback/verificado" size={180} bgColor="#ffffff" fgColor="#111111" level="H" />
          </div>

          <div className="absolute inset-5 overflow-hidden pointer-events-none z-20">
            <div className="qr-scan-line absolute left-0 right-0 h-[2px] bg-red-500 shadow-[0_0_6px_2px_rgba(239,68,68,0.45)]" />
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mt-5">
          <svg className="animate-spin text-gray-300 flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
          <span className="text-[11px] tracking-[0.18em] text-gray-400 font-black uppercase">
            Consultando código...
          </span>
        </div>

        {/* Popup central de saldo adicionado */}
        {showPopup && (
          <div className="absolute inset-0 flex items-center justify-center z-30">
            <div className="bg-white rounded-3xl shadow-2xl w-[210px] py-8 px-6 flex flex-col items-center popup-enter">
              <div className="w-[64px] h-[64px] rounded-full border-[3px] border-[#4caf50] flex items-center justify-center mb-4 check-pop">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#4caf50" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p className="text-[26px] font-black text-[#4caf50] leading-none mb-1 tabular-nums">
                +{valorRecebido}
              </p>
              <p className="text-[14px] text-gray-500 font-semibold">Adicionado ao saldo!</p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .toast-anim {
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
          will-change: transform, opacity;
        }
        .toast-hide { opacity: 0; transform: translate(-50%, -130%) scale(0.92); }
        .toast-show { opacity: 1; transform: translate(-50%, 0) scale(1); }
        .qr-scan-line { animation: scan 1.8s ease-in-out infinite; }
        @keyframes scan { 0% { top: 0%; } 50% { top: calc(100% - 2px); } 100% { top: 0%; } }
        .scan-progress { width: 20%; animation: progress 3.8s ease-in-out forwards; }
        @keyframes progress { 0% { width: 8%; } 100% { width: 100%; } }
        .popup-enter { animation: popup-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both; }
        .check-pop { animation: pop 0.38s 0.12s cubic-bezier(0.34,1.56,0.64,1) both; }
        @keyframes popup-in { from { transform: scale(0.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes pop { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}</style>
    </div>
  )
}
