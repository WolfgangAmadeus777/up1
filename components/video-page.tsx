"use client"

import { useEffect, useState } from "react"

const CHECKOUT_URL = "https://go.perfectpay.com.br/PPU38CQD06O"
const DELAY_BOTAO_MS = 165_000 // 2:45 minutos

export default function VideoPage() {
  const [mostrarBotao, setMostrarBotao] = useState(false)

  useEffect(() => {
    const s = document.createElement("script")
    s.src =
      "https://scripts.converteai.net/fc03d803-4795-4f47-92b9-4396de05022e/players/6a24936aac521c884b9f2edb/v4/player.js"
    s.async = true
    document.head.appendChild(s)
    return () => {
      try {
        document.head.removeChild(s)
      } catch {}
    }
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setMostrarBotao(true), DELAY_BOTAO_MS)
    return () => clearTimeout(t)
  }, [])

  const liberarSaque = () => {
    if (typeof window !== "undefined" && window.self !== window.top) {
      window.open(CHECKOUT_URL, "_blank")
    } else {
      window.location.href = CHECKOUT_URL
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#22c55e] px-4 py-8 font-sans">
      <div className="w-full max-w-[360px] bg-white rounded-[28px] shadow-2xl px-4 pt-5 pb-5 animate-in fade-in zoom-in-95 duration-500">
        <h1 className="text-center text-[15px] font-extrabold text-[#22c55e] mb-3">
          Assista para liberar seu saque
        </h1>

        {/* Player VSL */}
        <div className="w-full rounded-2xl overflow-hidden bg-black">
          <vturb-smartplayer
            id="vid-6a24936aac521c884b9f2edb"
            style={{ display: "block", margin: "0 auto", width: "100%", maxWidth: "400px" }}
          />
        </div>

        {/* Botão liberado após o delay */}
        {mostrarBotao && (
          <button
            onClick={liberarSaque}
            className="mt-4 w-full rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white text-[16px] font-extrabold py-4 transition-all active:scale-[0.97] shadow-lg shadow-green-300 animate-in fade-in slide-in-from-bottom-3 duration-500"
          >
            LIBERAR SAQUE!
          </button>
        )}
      </div>
    </main>
  )
}
