"use client"

interface SaquePageProps {
  valor: string
  onConfirmar: () => void
}

export default function SaquePage({ valor, onConfirmar }: SaquePageProps) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#3ac162] px-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[360px] px-8 py-9 text-center">
        <h1 className="text-[22px] font-black text-gray-900 leading-snug mb-5">
          Realize agora seu
          <br />
          saque de <span className="text-[#3ac162]">{valor}</span>!
        </h1>

        <p className="text-[16px] text-gray-600 font-semibold mb-2">Chegou a hora boa!</p>

        <p className="text-[13px] text-gray-400 font-medium leading-relaxed mb-7 px-2">
          Confirme sua chave pix já cadastrada, e receba seu saque de imediato.
        </p>

        <button
          onClick={onConfirmar}
          className="w-full rounded-full bg-[#3ac162] hover:bg-[#33ad57] active:scale-[0.97] text-white text-[16px] font-black py-4 transition-all shadow-lg shadow-green-200"
        >
          Ok!
        </button>
      </div>
    </main>
  )
}
