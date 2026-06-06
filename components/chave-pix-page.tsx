"use client"

import { useState } from "react"

interface ChavePixPageProps {
  valor: string
  onConfirmar: () => void
}

export default function ChavePixPage({ valor, onConfirmar }: ChavePixPageProps) {
  const [chave, setChave] = useState("")
  const podeConfirmar = chave.trim().length > 0

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#3ac162] px-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[360px] px-8 py-9 text-center">
        <h1 className="text-[22px] font-black text-gray-900 mb-3">Confirme sua chave PIX</h1>

        <p className="text-[14px] text-gray-500 font-medium leading-relaxed mb-7">
          Digite sua chave PIX para receber o valor de{" "}
          <span className="text-[#3ac162] font-black">{valor}</span>
        </p>

        <label htmlFor="chave-pix" className="block text-left text-[14px] font-bold text-gray-800 mb-2">
          Chave PIX (CPF, E-mail, Telefone ou Aleatória)
        </label>

        <input
          id="chave-pix"
          type="text"
          inputMode="text"
          value={chave}
          onChange={(e) => setChave(e.target.value)}
          placeholder="Digite sua chave PIX"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-[15px] text-gray-800 placeholder:text-gray-400 outline-none focus:border-[#3ac162] focus:ring-2 focus:ring-[#3ac162]/20 transition-all mb-6"
        />

        <button
          onClick={() => podeConfirmar && onConfirmar()}
          disabled={!podeConfirmar}
          className={`w-full rounded-xl text-white text-[16px] font-black py-4 transition-all ${
            podeConfirmar
              ? "bg-[#3ac162] hover:bg-[#33ad57] active:scale-[0.97] shadow-lg shadow-green-200"
              : "bg-[#8fd9a8] cursor-not-allowed"
          }`}
        >
          Confirmar Saque
        </button>
      </div>
    </main>
  )
}
