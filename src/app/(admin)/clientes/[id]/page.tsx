import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ClienteHistoricoPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <a href="/clientes" className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-full text-slate-500 hover:bg-slate-50 transition-colors">
          ←
        </a>
        <div>
          <h1 className="text-2xl font-normal text-slate-700">Amanda Silva</h1>
          <p className="text-slate-500 text-sm">Cliente desde Jan/2026 • (11) 98765-4321</p>
        </div>
      </div>

      <h2 className="text-lg font-medium text-slate-700 mb-4">Histórico de Atendimentos</h2>
      
      <Card className="card-premium border-0 p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-medium">Data</th>
                <th className="px-6 py-4 font-medium">Horário</th>
                <th className="px-6 py-4 font-medium">Serviço</th>
                <th className="px-6 py-4 font-medium">Avaliação</th>
                <th className="px-6 py-4 font-medium">Pós-venda (Mensagem)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-700">15/06/2026</td>
                <td className="px-6 py-4">14:00</td>
                <td className="px-6 py-4">Limpeza de Pele Profunda</td>
                <td className="px-6 py-4 text-amber-400 text-lg">★★★★★</td>
                <td className="px-6 py-4">
                  <span className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md text-xs font-medium border border-emerald-100 w-fit">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Enviada
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-700">10/05/2026</td>
                <td className="px-6 py-4">15:30</td>
                <td className="px-6 py-4">Design de Sobrancelha</td>
                <td className="px-6 py-4 text-amber-400 text-lg">★★★★<span className="text-slate-200">★</span></td>
                <td className="px-6 py-4">
                  <span className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md text-xs font-medium border border-emerald-100 w-fit">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Enviada
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-700">02/04/2026</td>
                <td className="px-6 py-4">09:00</td>
                <td className="px-6 py-4">Drenagem Linfática</td>
                <td className="px-6 py-4 text-slate-300 text-sm italic">Sem nota</td>
                <td className="px-6 py-4">
                  <span className="flex items-center gap-2 text-rose-600 bg-rose-50 px-2 py-1 rounded-md text-xs font-medium border border-rose-100 w-fit">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                    Falhou
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
