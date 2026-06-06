"use client"

import { useState } from "react"
import Image from "next/image"

interface ProdutoAvaliacao {
  nome: string
  imagem: string
  valor: string
}

interface AvaliacaoPageProps {
  saldo: string
  produtos: ProdutoAvaliacao[]
  rodada: number
  onComplete: () => void
}

export default function AvaliacaoPage({ saldo, produtos, rodada, onComplete }: AvaliacaoPageProps) {
  const [estrelas, setEstrelas] = useState(0)
  const [hover, setHover] = useState(0)
  const total = produtos.length
  const produto = produtos[Math.min(rodada, total - 1)]
  const progresso = ((rodada + 1) / total) * 100
  const isUltima = rodada + 1 >= total

  const handleProximo = () => {
    if (estrelas === 0) return
    setEstrelas(0)
    setHover(0)
    onComplete()
  }

  return (
    <div className="min-h-screen bg-[#4caf50] flex flex-col items-center justify-center px-4 relative">
      {/* Badge de saldo no topo direito */}
      <div className="absolute top-4 right-4 bg-white rounded-xl px-5 py-3 shadow-md">
        <span className="text-[14px] font-semibold text-gray-500">Saldo: </span>
        <span className="text-[17px] font-black text-[#4caf50] tabular-nums">{saldo}</span>
      </div>

      <div className="w-full max-w-[340px]">
        {/* Progresso */}
        <p className="text-center text-[13px] text-white font-medium mb-2">
          Avaliação {rodada + 1} de {total}
        </p>
        <div className="h-[7px] w-full bg-white/30 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-white rounded-full transition-all duration-500"
            style={{ width: `${progresso}%` }}
          />
        </div>

        {/* Card */}
        <div className="relative bg-white rounded-2xl shadow-2xl pt-9 px-6 pb-6">
          {/* Faixa vermelha topo */}
          <div className="absolute top-0 left-0 right-0 h-3 bg-[#e53935] rounded-t-2xl" />

          <h2 className="text-center text-[17px] font-black text-gray-900 mb-5">Avalie este produto</h2>

          {/* Imagem produto */}
          <div className="relative w-[160px] h-[160px] mx-auto rounded-2xl overflow-hidden bg-gray-900 mb-4">
            <Image src={produto.imagem} alt={produto.nome} fill className="object-cover" />
          </div>

          <p className="text-center text-[17px] font-black text-gray-900 mb-1">{produto.nome}</p>
          <p className="text-center text-[14px] font-black text-[#4caf50] mb-5 tabular-nums">{produto.valor}</p>

          {/* Estrelas */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((n) => {
              const ativo = (hover || estrelas) >= n
              return (
                <button
                  key={n}
                  onClick={() => setEstrelas(n)}
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(0)}
                  className="transition-transform active:scale-90"
                  aria-label={`${n} estrelas`}
                >
                  <svg width="34" height="34" viewBox="0 0 24 24" fill={ativo ? "#fbbf24" : "none"} stroke={ativo ? "#fbbf24" : "#d1d5db"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </button>
              )
            })}
          </div>

          <button
            onClick={handleProximo}
            disabled={estrelas === 0}
            className={`w-full rounded-xl text-white text-[15px] font-black py-3.5 transition-all ${
              estrelas === 0
                ? "bg-[#a5d6a7] cursor-not-allowed"
                : "bg-[#4caf50] hover:bg-[#43a047] active:scale-[0.97] shadow-lg shadow-green-200"
            }`}
          >
            {isUltima ? "Finalizar" : "Próximo"}
          </button>
        </div>
      </div>
    </div>
  )
}
