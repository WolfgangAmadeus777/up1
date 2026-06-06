"use client"

import { useEffect, useRef } from "react"

interface BackRedirectPageProps {
  saldo: string
  onVoltar: () => void
}

export default function BackRedirectPage({ saldo, onVoltar }: BackRedirectPageProps) {
  const script1Loaded = useRef(false)
  const script2Loaded = useRef(false)

  useEffect(() => {
    if (!script1Loaded.current) {
      script1Loaded.current = true
      const s = document.createElement("script")
      s.src = "https://scripts.converteai.net/fc03d803-4795-4f47-92b9-4396de05022e/players/6a233af7cf5b757b7649992e/v4/player.js"
      s.async = true
      document.head.appendChild(s)
    }
    if (!script2Loaded.current) {
      script2Loaded.current = true
      const s = document.createElement("script")
      s.src = "https://scripts.converteai.net/fc03d803-4795-4f47-92b9-4396de05022e/players/6a233afdeff39dcb2aeca5ba/v4/player.js"
      s.async = true
      document.head.appendChild(s)
    }
  }, [])

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="w-full bg-white border-b border-gray-100">
        <div className="max-w-lg mx-auto px-5 py-4 flex items-center justify-between">
          <span className="text-[22px] font-black leading-none select-none">
            <span className="text-gray-900">cashno</span>
            <span className="text-[#4caf50]">pix</span>
          </span>
          <span className="bg-[#4caf50] text-white text-[13px] font-black px-4 py-1.5 rounded-full tabular-nums">
            {saldo}
          </span>
        </div>
        <div className="h-px bg-gray-200 w-full" />
      </header>

      {/* Conteudo */}
      <main className="flex-1 max-w-lg mx-auto w-full px-5 py-6 flex flex-col">
        {/* Alerta */}
        <div className="text-center mb-5">
          <h2 className="text-[22px] font-black text-gray-900 mb-2">ESPERE!</h2>
          <p className="text-[13.5px] text-gray-600 font-semibold leading-relaxed">
            Você já acumulou um saldo de {saldo}.<br />
            Caso você saia agora, seu saldo será transferido para a conta da{" "}
            próxima pessoa na fila.
          </p>
        </div>

        {/* Titulo videos */}
        <p className="text-[13.5px] font-black text-gray-800 text-center mb-4">
          Veja outras pessoas que já estão sacando:
        </p>

        {/* Dois videos lado a lado */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="rounded-2xl overflow-hidden bg-gray-100 shadow-sm">
            {/* @ts-ignore */}
            <vturb-smartplayer
              id="vid-6a233af7cf5b757b7649992e"
              style={{ display: "block", width: "100%" }}
            />
          </div>
          <div className="rounded-2xl overflow-hidden bg-gray-100 shadow-sm">
            {/* @ts-ignore */}
            <vturb-smartplayer
              id="vid-6a233afdeff39dcb2aeca5ba"
              style={{ display: "block", width: "100%" }}
            />
          </div>
        </div>

        {/* Texto e botao */}
        <div className="text-center mb-4">
          <p className="text-[13px] font-black text-gray-700 leading-snug">
            Cadastre sua chave para realizar seu primeiro saque completo.
          </p>
          <p className="text-[13px] font-black text-gray-700 mt-0.5">
            Valor total disponível com bônus extra:{" "}
            <span className="text-[#4caf50]">{saldo}</span>
          </p>
        </div>

        <a
          href="https://lp2.appcash-nopix.online/"
          target="_top"
          className="w-full rounded-full bg-[#4caf50] hover:bg-[#43a047] active:scale-[0.97] text-white text-[12px] font-black tracking-[0.18em] uppercase py-[16px] transition-all shadow-lg shadow-green-200 text-center block"
        >
          Cadastrar chave pix
        </a>

        {/* Voltar */}
        <button
          onClick={() => {
            // Reempurra os estados de proteção antes de voltar
            window.history.pushState({ backRedirect: true }, "")
            window.history.pushState({ backRedirect: false }, "")
            onVoltar()
          }}
          className="mt-4 text-center text-[12px] text-gray-400 font-semibold underline underline-offset-2"
        >
          Voltar e continuar resgatando
        </button>
      </main>
    </div>
  )
}
