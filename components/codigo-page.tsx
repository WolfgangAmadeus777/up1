"use client"

import { useRef, useState, useEffect } from "react"
import PageHeader from "@/components/page-header"

interface CodigoPageProps {
  nome: string
  saldo: string
  codigo: string[]
  valor: string
  progresso: number
  etapaAtual?: number
  onComplete?: () => void
}

export default function CodigoPage({ nome, saldo, codigo, valor, progresso, etapaAtual, onComplete }: CodigoPageProps) {
  const [inputs, setInputs] = useState(["", "", "", ""])
  const [verificado, setVerificado] = useState(false)
  const [cortado, setCortado] = useState(false)
  const [erro, setErro] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (index: number, value: string) => {
    const char = value.toUpperCase().replace(/[^A-Z]/g, "").slice(-1)
    const updated = [...inputs]
    updated[index] = char
    setInputs(updated)
    setErro(false)

    if (char && index < 3) {
      inputRefs.current[index + 1]?.focus()
    }

    if (updated.every((c) => c !== "")) {
      const correto = updated.every((c, i) => c === codigo[i])
      if (correto) {
        // 1. Anima o corte do ticket
        setTimeout(() => setCortado(true), 150)
        // 2. Mostra o popup de verificado
        setTimeout(() => setVerificado(true), 700)
      } else {
        setTimeout(() => {
          setErro(true)
          setInputs(["", "", "", ""])
          setTimeout(() => inputRefs.current[0]?.focus(), 50)
        }, 150)
      }
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (inputs[index]) {
        const updated = [...inputs]
        updated[index] = ""
        setInputs(updated)
        setErro(false)
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    }
  }

  useEffect(() => {
    if (!verificado) return
    const t = setTimeout(() => onComplete?.(), 2000)
    return () => clearTimeout(t)
  }, [verificado, onComplete])

  return (
    <div className="min-h-screen bg-[#f7f7f7] flex flex-col">
      <PageHeader nome={nome} saldo={saldo} progresso={progresso} etapaAtual={etapaAtual} />

      <main className="flex-1 flex flex-col items-center pt-8 px-5 pb-10">
        <div className="w-full max-w-sm">

          {/* Título */}
          <div className="flex items-center gap-2 mb-5">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#4caf50] flex-shrink-0">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <p className="text-[12px] font-black text-gray-800 uppercase tracking-[0.08em]">
              Preencha o código para receber o valor!
            </p>
          </div>

          {/* Cupom com animação de corte */}
          <div className="w-full relative" style={{ perspective: "800px" }}>

            {/* Metade SUPERIOR do cupom */}
            <div className={`ticket-top w-full ${cortado ? "ticket-top-cut" : ""}`}>
              <div className="bg-[#4caf50] rounded-t-2xl py-3 text-center">
                <span className="text-white font-black text-[15px] tracking-wide">Valor: {valor}</span>
              </div>
              <div className="bg-white px-6 pt-6 pb-4 text-center">
                <p className="text-[10px] tracking-[0.3em] text-gray-400 font-black uppercase mb-2">Código</p>
                <p className={`text-[46px] font-black tracking-[0.22em] leading-none mb-1 transition-colors duration-300 ${cortado ? "text-[#4caf50]" : "text-gray-900"}`}>
                  {codigo.join(" ")}
                </p>
              </div>
            </div>

            {/* Linha de corte serrilhada */}
            <div className={`relative h-[18px] bg-white transition-all duration-500 ${cortado ? "opacity-0" : ""}`}>
              <div className="absolute left-0 right-0 top-1/2 border-t-2 border-dashed border-gray-200" />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[45%] w-7 h-7 rounded-full bg-[#f7f7f7] border-2 border-gray-100" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[45%] w-7 h-7 rounded-full bg-[#f7f7f7] border-2 border-gray-100" />
            </div>

            {/* Metade INFERIOR do cupom */}
            <div className={`ticket-bottom w-full ${cortado ? "ticket-bottom-cut" : ""}`}>
              <div className="bg-white px-6 pt-3 pb-5 text-center rounded-b-2xl">
                <p className="text-[11px] text-gray-400 font-semibold tracking-wide">
                  Válido por tempo limitado
                </p>
              </div>
            </div>

            {/* Sombra unificada quando não cortado */}
            {!cortado && (
              <div className="absolute inset-0 rounded-2xl shadow-md pointer-events-none" />
            )}
          </div>

          {/* Instrução */}
          <p className="text-center text-[14px] font-bold text-gray-700 mt-5 mb-4">
            Digite o código acima
          </p>

          {/* Inputs */}
          <div className="flex justify-center gap-3">
            {codigo.map((_, i) => (
              <input
                key={i}
                ref={(el) => { inputRefs.current[i] = el }}
                type="text"
                inputMode="text"
                maxLength={1}
                value={inputs[i]}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onFocus={() => setErro(false)}
                className={[
                  "w-[62px] h-[62px] rounded-2xl text-center font-black outline-none border-2 transition-all uppercase caret-transparent",
                  erro
                    ? "bg-red-50 border-red-400 text-red-500 erro-shake"
                    : inputs[i]
                    ? "bg-green-50 border-[#4caf50] text-gray-900"
                    : "bg-gray-100 border-gray-200 text-gray-800 focus:border-[#4caf50] focus:bg-white",
                ].join(" ")}
                style={{ fontSize: 24 }}
              />
            ))}
          </div>

          {/* Aviso de erro */}
          {erro && (
            <div className="mt-4 flex items-center justify-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 erro-shake">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p className="text-[13px] font-bold text-red-500">Código incorreto! Tente novamente.</p>
            </div>
          )}
        </div>
      </main>

      {/* Overlay de verificado — cobre TODA a tela com blur */}
      {verificado && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center verificado-overlay">
          {/* Backdrop blur real */}
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />

          {/* Card de sucesso */}
          <div className="relative z-10 bg-white rounded-3xl shadow-2xl px-10 py-10 flex flex-col items-center verificado-card mx-6 max-w-[320px] w-full">
            <div className="w-20 h-20 rounded-full bg-[#4caf50] flex items-center justify-center mb-5 verificado-check-pop shadow-lg shadow-green-200">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <p className="text-[22px] font-black text-gray-900 mb-1">Código verificado!</p>
            <p className="text-[14px] font-semibold text-gray-400">Resgatando seu cashback...</p>
          </div>
        </div>
      )}

      <style>{`
        /* Corte do ticket — topo sobe */
        .ticket-top { transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.5s ease; border-radius: 1rem 1rem 0 0; }
        .ticket-top-cut { transform: translateY(-12px) rotate(-1.5deg); box-shadow: 0 -8px 24px rgba(0,0,0,0.10); }

        /* Corte do ticket — rodapé desce */
        .ticket-bottom { transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.5s ease; border-radius: 0 0 1rem 1rem; }
        .ticket-bottom-cut { transform: translateY(12px) rotate(1.5deg); box-shadow: 0 8px 24px rgba(0,0,0,0.10); }

        /* Overlay fade in */
        .verificado-overlay { animation: overlay-fadein 0.3s ease forwards; }
        @keyframes overlay-fadein { from { opacity: 0; } to { opacity: 1; } }

        /* Card sobe com bounce */
        .verificado-card { animation: card-up 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        @keyframes card-up { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

        /* Check pop */
        .verificado-check-pop { animation: check-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.15s both; }
        @keyframes check-pop { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }

        /* Shake de erro */
        .erro-shake { animation: shake 0.45s ease; }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          15%     { transform: translateX(-7px); }
          35%     { transform: translateX(7px); }
          55%     { transform: translateX(-5px); }
          75%     { transform: translateX(5px); }
        }
      `}</style>
    </div>
  )
}
