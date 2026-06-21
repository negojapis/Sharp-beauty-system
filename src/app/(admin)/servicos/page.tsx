import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ServicosPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-normal text-slate-700">Serviços</h1>
        <Button className="bg-rose-500 hover:bg-rose-600 text-white rounded-xl">
          + Novo Serviço
        </Button>
      </div>

      <Card className="card-premium border-0 p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-medium">Nome do Serviço</th>
                <th className="px-6 py-4 font-medium">Categoria</th>
                <th className="px-6 py-4 font-medium">Duração</th>
                <th className="px-6 py-4 font-medium">Valor</th>
                <th className="px-6 py-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-700">Limpeza de Pele Profunda</td>
                <td className="px-6 py-4">Facial</td>
                <td className="px-6 py-4">1h 30m</td>
                <td className="px-6 py-4 font-medium text-slate-700">R$ 150,00</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-rose-500 font-medium">Editar</button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-700">Drenagem Linfática</td>
                <td className="px-6 py-4">Corporal</td>
                <td className="px-6 py-4">1h 00m</td>
                <td className="px-6 py-4 font-medium text-slate-700">R$ 120,00</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-rose-500 font-medium">Editar</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
