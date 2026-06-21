import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ClientesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-normal text-slate-700">Clientes</h1>
        <Button className="bg-rose-500 hover:bg-rose-600 text-white rounded-xl">
          + Novo Cliente
        </Button>
      </div>

      <Card className="card-premium border-0 p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-medium">Nome</th>
                <th className="px-6 py-4 font-medium">Telefone</th>
                <th className="px-6 py-4 font-medium">Último Agendamento</th>
                <th className="px-6 py-4 font-medium">Último Serviço</th>
                <th className="px-6 py-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              {/* Exemplo Mockado */}
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-700">Amanda Silva</td>
                <td className="px-6 py-4">(11) 98765-4321</td>
                <td className="px-6 py-4">Hoje, 14:00</td>
                <td className="px-6 py-4">
                  <span className="bg-rose-50 text-rose-600 px-2.5 py-1 rounded-md text-xs font-medium border border-rose-100">
                    Limpeza de Pele
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <a href="/clientes/1" className="text-rose-500 hover:text-rose-600 font-medium">Ver Histórico</a>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-700">Beatriz Costa</td>
                <td className="px-6 py-4">(11) 91234-5678</td>
                <td className="px-6 py-4">20/06/2026</td>
                <td className="px-6 py-4">
                  <span className="bg-lilac-50 text-lilac-600 px-2.5 py-1 rounded-md text-xs font-medium border border-lilac-100">
                    Design de Sobrancelha
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <a href="/clientes/2" className="text-rose-500 hover:text-rose-600 font-medium">Ver Histórico</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
