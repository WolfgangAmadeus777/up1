"use client"

interface PageHeaderProps {
  nome: string
  saldo: string
  progresso: number
  etapaAtual?: number
  totalEtapas?: number
}

export default function PageHeader({ nome, saldo, progresso, etapaAtual, totalEtapas = 6 }: PageHeaderProps) {
  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="max-w-lg mx-auto px-4 pt-4 pb-3">
        <div className="flex items-center justify-between mb-3">
          {/* Logo CashNoPix */}
          <span className="text-[22px] leading-none select-none font-black">
            <span className="text-gray-900">Cash</span>
            <span className="text-[#4caf50]">No</span>
            <span className="text-gray-900">Pix</span>
          </span>
          <span className="bg-[#4caf50] text-white text-[14px] font-black px-4 py-1.5 rounded-full tabular-nums shadow-sm">
            {saldo}
          </span>
        </div>
        {/* Barra de progresso */}
        <div className="h-[7px] w-full bg-gray-100 rounded-full overflow-hidden mb-1.5">
          <div
            className="h-full bg-[#4caf50] rounded-full transition-all duration-700"
            style={{ width: `${progresso}%` }}
          />
        </div>
        <p className="text-[12px] text-gray-400 font-semibold">
          Seu progresso {nome}{etapaAtual !== undefined ? `: ${etapaAtual}/${totalEtapas}` : ""}
        </p>
      </div>
    </header>
  )
}
