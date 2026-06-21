export default function CaixaPage() {
  return (
    <div className="space-y-6 flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-4">
        <div className="w-8 h-8 border-2 border-rose-400 rounded-full opacity-50" />
      </div>
      <h1 className="text-2xl font-normal text-slate-700">Caixa Diário</h1>
      <p className="text-slate-500 max-w-md text-center">
        O fluxo de caixa e o controle financeiro serão desenvolvidos na Etapa 4. Fique de olho!
      </p>
    </div>
  )
}
