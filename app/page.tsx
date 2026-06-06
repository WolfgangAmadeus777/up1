"use client"

import { useState, useEffect, useRef } from "react"
import QrCodePage from "@/components/qrcode-page"
import AvaliacaoPage from "@/components/avaliacao-page"
import VideoPage from "@/components/video-page"
import ParabensPage from "@/components/parabens-page"
import SaquePage from "@/components/saque-page"
import ChavePixPage from "@/components/chave-pix-page"
import BackRedirectPage from "@/components/back-redirect-page"
import LoadingPage from "@/components/loading-page"

type Etapa = "loading" | "inicio" | "qrcode" | "avaliacao" | "saque" | "chavepix" | "parabens" | "video" | "back"

const PRODUTOS_AVALIACAO = [
  { nome: "iPhone 15 Pro Max", imagem: "/iphone-15-pro-max.png", valor: "R$ 9.499,00" },
  { nome: "MacBook Air M3", imagem: "/macbook-pro.png", valor: "R$ 12.999,00" },
  { nome: "PlayStation 5", imagem: "/playstation-5.png", valor: "R$ 4.299,00" },
  { nome: "AirPods Pro 2", imagem: "/airpods-pro.png", valor: "R$ 1.849,00" },
  { nome: "Apple Watch Ultra", imagem: "/apple-watch.png", valor: "R$ 6.999,00" },
  { nome: "iPad Pro 12.9", imagem: "/ipad-pro.png", valor: "R$ 10.499,00" },
]

function formatSaldo(v: number): string {
  return `R$ ${v.toFixed(2).replace(".", ",")}`
}

export default function Page() {
  const [nome, setNome] = useState("")
  const [segundos, setSegundos] = useState(51)
  const [etapa, setEtapa] = useState<Etapa>("loading")
  const [rodada, setRodada] = useState(0)
  const [saldoAtual, setSaldoAtual] = useState(467.0)
  const etapaRef = useRef<Etapa>("inicio")
  const etapaAnteriorRef = useRef<Etapa>("inicio")

  // Mantém refs sincronizadas com o estado
  useEffect(() => {
    if (etapa !== "back") etapaAnteriorRef.current = etapa
    etapaRef.current = etapa
  }, [etapa])

  // Intercepta botão voltar do navegador
  useEffect(() => {
    // Empurra dois estados: um marcado e um limpo
    window.history.pushState({ backRedirect: true }, "")
    window.history.pushState({ backRedirect: false }, "")

    const handlePop = (e: PopStateEvent) => {
      if (etapaRef.current === "back") return
      // Se o state que saiu era o estado "falso" (backRedirect: false),
      // significa que o usuário clicou em voltar — mostra a página de back redirect
      if (!e.state?.backRedirect) {
        // Empurra de volta para manter o usuário na pilha
        window.history.pushState({ backRedirect: false }, "")
        setEtapa("back")
      }
    }

    window.addEventListener("popstate", handlePop)
    return () => window.removeEventListener("popstate", handlePop)
  }, [])

  useEffect(() => {
    if (etapa !== "inicio" || segundos <= 0) return
    const t = setTimeout(() => setSegundos((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [segundos, etapa])

  const formatarTempo = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`
  }

  const saldoFormatado = formatSaldo(saldoAtual)

  const renderEtapa = () => {
    if (etapa === "loading")
      return <LoadingPage onComplete={() => setEtapa("inicio")} />

    if (etapa === "back")
      return (
        <BackRedirectPage
          saldo={saldoFormatado}
          onVoltar={() => setEtapa(etapaAnteriorRef.current)}
        />
      )

    if (etapa === "qrcode")
      return (
        <QrCodePage
          nome={nome}
          saldo={saldoFormatado}
          progresso={30}
          valorRecebido="R$ 155,46"
          onComplete={() => {
            setSaldoAtual((s) => s + 155.46)
            setEtapa("avaliacao")
          }}
        />
      )

    if (etapa === "avaliacao")
      return (
        <AvaliacaoPage
          saldo={saldoFormatado}
          produtos={PRODUTOS_AVALIACAO}
          rodada={rodada}
          onComplete={() => {
            const next = rodada + 1
            if (next >= PRODUTOS_AVALIACAO.length) {
              setEtapa("saque")
            } else {
              setRodada(next)
              setEtapa("qrcode")
            }
          }}
        />
      )

    if (etapa === "saque")
      return (
        <SaquePage
          valor={saldoFormatado}
          onConfirmar={() => setEtapa("chavepix")}
        />
      )

    if (etapa === "chavepix")
      return (
        <ChavePixPage
          valor={saldoFormatado}
          onConfirmar={() => setEtapa("video")}
        />
      )

    if (etapa === "parabens")
      return <ParabensPage nome={nome} saldoTotal={saldoFormatado} onAssistir={() => setEtapa("video")} />

    if (etapa === "video")
      return <VideoPage />

    return (
      <main className="min-h-screen flex items-center justify-center bg-[#4caf50] px-4">
        <div className="w-full max-w-[340px]">
          <div className="bg-white rounded-3xl shadow-2xl px-7 py-9 text-center">
            <h1 className="text-[26px] font-black text-gray-900 leading-tight mb-6">
              Bem-vindo ao app!
            </h1>

            <div className="inline-block bg-gray-100 rounded-full px-5 py-2.5 mb-6">
              <span className="text-[13.5px] font-black text-gray-800">
                Valor da taxa adicionado ao saldo!
              </span>
            </div>

            <p className="text-[16px] text-gray-500 font-semibold leading-relaxed mb-3">
              Você tem <span className="text-[#4caf50] font-black">R$ 467,00</span> disponível em sua conta.
            </p>

            <p className="text-[14px] text-gray-500 font-semibold leading-snug mb-7">
              Responda mais 3 pesquisas e{" "}
              <span className="text-gray-700 font-black">realize seu primeiro SAQUE!</span>
            </p>

            <button
              onClick={() => setEtapa("qrcode")}
              className="w-full rounded-full bg-[#66bb6a] hover:bg-[#4caf50] text-white text-[16px] font-black py-4 transition-all active:scale-[0.97] shadow-lg shadow-green-200"
            >
              Começar!
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <div key={etapa} className="animate-in fade-in slide-in-from-bottom-2 duration-500 ease-out">
      {renderEtapa()}
    </div>
  )
}
