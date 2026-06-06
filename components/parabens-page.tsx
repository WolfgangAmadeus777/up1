"use client"

interface ParabensPageProps {
  nome: string
  saldoTotal: string
  onAssistir: () => void
}

export default function ParabensPage({ nome, saldoTotal, onAssistir }: ParabensPageProps) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#4caf50] px-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[340px] px-8 py-10 text-center">
        <div className="text-[52px] mb-4 leading-none select-none">🎉</div>

        <h1 className="text-[26px] font-black text-gray-900 mb-2 leading-tight">
          Parabéns {nome}!
        </h1>

        <p className="text-[14px] text-gray-600 font-semibold leading-relaxed mb-1">
          Você acaba de ganhar{" "}
          <span className="text-[#4caf50] font-black tabular-nums">{saldoTotal}</span>!
        </p>

        <p className="text-[13px] text-gray-400 font-semibold leading-relaxed mt-3 mb-8">
          Assista um curto vídeo com um passo a passo
          explicativo para você aprender a cadastrar sua
          chave <strong className="text-gray-700">PIX</strong> e realizar o seu primeiro{" "}
          <strong className="text-gray-700">SAQUE</strong>.
        </p>

        <button
          onClick={onAssistir}
          className="w-full rounded-full bg-[#4caf50] hover:bg-[#43a047] active:scale-[0.97] text-white text-[14px] font-black py-4 transition-all shadow-lg shadow-green-200"
        >
          Assistir vídeo 📺
        </button>
      </div>
    </main>
  )
}
