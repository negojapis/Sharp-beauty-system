import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ProfissionaisPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-normal text-slate-700">Profissionais</h1>
        <Button className="bg-rose-500 hover:bg-rose-600 text-white rounded-xl">
          + Novo Profissional
        </Button>
      </div>

      <Card className="card-premium border-0 p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-medium">Nome</th>
                <th className="px-6 py-4 font-medium">Especialidade</th>
                <th className="px-6 py-4 font-medium">Telefone</th>
                <th className="px-6 py-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-lilac-100 text-lilac-600 flex items-center justify-center font-bold text-xs">CS</div>
                  <span className="font-medium text-slate-700">Camila Silva</span>
                </td>
                <td className="px-6 py-4">Esteticista Facial</td>
                <td className="px-6 py-4">(11) 99999-1111</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-rose-500 font-medium">Editar</button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-xs">JO</div>
                  <span className="font-medium text-slate-700">Juliana Oliveira</span>
                </td>
                <td className="px-6 py-4">Massoterapeuta</td>
                <td className="px-6 py-4">(11) 98888-2222</td>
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
