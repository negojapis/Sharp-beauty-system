import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        
        {/* CARD 1: Agendamentos */}
        <Dialog>
          <DialogTrigger asChild>
            <Card className="card-premium border-0 cursor-pointer hover:ring-2 hover:ring-rose-200 transition-all">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-slate-600">Agendamentos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-light text-slate-700">12</div>
                <p className="text-xs text-emerald-500 mt-2 font-medium hover:underline">Ver os 2 confirmados</p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-2xl border-0 p-0 overflow-hidden bg-white">
            <div className="bg-emerald-50 p-6 border-b border-emerald-100">
              <DialogTitle className="text-xl font-normal text-slate-700">Agendamentos Confirmados</DialogTitle>
              <p className="text-sm text-slate-500 mt-1">Clientes confirmados para hoje.</p>
            </div>
            <div className="p-0 divide-y divide-slate-100">
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div>
                  <p className="font-medium text-slate-700">Jéssica Alves</p>
                  <p className="text-sm text-slate-500">Massagem Relaxante</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-slate-700">09:00</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div>
                  <p className="font-medium text-slate-700">Carla Mendes</p>
                  <p className="text-sm text-slate-500">Drenagem Linfática</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-slate-700">15:00</p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* CARD 2: Cancelados */}
        <Dialog>
          <DialogTrigger asChild>
            <Card className="card-premium border-0 cursor-pointer hover:ring-2 hover:ring-rose-200 transition-all">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-slate-600">Cancelados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-light text-slate-700">2</div>
                <p className="text-xs text-rose-500 mt-2 font-medium hover:underline">Ver os cancelamentos</p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-2xl border-0 p-0 overflow-hidden bg-white">
            <div className="bg-rose-50 p-6 border-b border-rose-100">
              <DialogTitle className="text-xl font-normal text-slate-700">Cancelamentos de Hoje</DialogTitle>
              <p className="text-sm text-slate-500 mt-1">Detalhes dos clientes que cancelaram.</p>
            </div>
            <div className="p-0 divide-y divide-slate-100">
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div>
                  <p className="font-medium text-slate-700">Ana Paula</p>
                  <p className="text-sm text-slate-500 text-rose-500">Motivo: Imprevisto no trabalho</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-slate-700 line-through text-slate-400">10:00</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div>
                  <p className="font-medium text-slate-700">Luciana Gomes</p>
                  <p className="text-sm text-slate-500 text-rose-500">Motivo: Doença</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-slate-700 line-through text-slate-400">16:30</p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* CARD 3: Caixa do Dia */}
        <Dialog>
          <DialogTrigger asChild>
            <Card className="card-premium border-0 cursor-pointer hover:ring-2 hover:ring-rose-200 transition-all">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-slate-600">Caixa do Dia</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-light text-slate-700">R$ 1.450</div>
                <p className="text-xs text-slate-400 mt-2 font-medium hover:underline">Ver extrato rápido</p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-2xl border-0 p-0 overflow-hidden bg-white">
            <div className="bg-amber-50 p-6 border-b border-amber-100">
              <DialogTitle className="text-xl font-normal text-slate-700">Movimentações de Hoje</DialogTitle>
              <p className="text-sm text-slate-500 mt-1">Resumo das últimas entradas.</p>
            </div>
            <div className="p-0 divide-y divide-slate-100">
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div>
                  <p className="font-medium text-slate-700">Limpeza de Pele - Amanda</p>
                  <p className="text-sm text-slate-500">PIX</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-emerald-600">+ R$ 150,00</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div>
                  <p className="font-medium text-slate-700">Massagem - Jéssica</p>
                  <p className="text-sm text-slate-500">Cartão de Crédito</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-emerald-600">+ R$ 120,00</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div>
                  <p className="font-medium text-slate-700">Pagamento de Material</p>
                  <p className="text-sm text-slate-500">Fornecedor</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-rose-500">- R$ 350,00</p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* CARD 4: Clientes */}
        <Dialog>
          <DialogTrigger asChild>
            <Card className="card-premium border-0 cursor-pointer hover:ring-2 hover:ring-rose-200 transition-all">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-slate-600">Clientes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-light text-slate-700">485</div>
                <p className="text-xs text-emerald-500 mt-2 font-medium hover:underline">Ver novos cadastros</p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-2xl border-0 p-0 overflow-hidden bg-white">
            <div className="bg-lilac-50 p-6 border-b border-lilac-100">
              <DialogTitle className="text-xl font-normal text-slate-700">Novos Cadastros</DialogTitle>
              <p className="text-sm text-slate-500 mt-1">Visão geral do crescimento da base.</p>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-white border border-slate-100 rounded-xl p-3 text-center shadow-sm">
                  <p className="text-xs text-slate-400 font-medium mb-1">7 Dias</p>
                  <p className="text-lg font-semibold text-lilac-600">+12</p>
                </div>
                <div className="bg-white border border-slate-100 rounded-xl p-3 text-center shadow-sm">
                  <p className="text-xs text-slate-400 font-medium mb-1">15 Dias</p>
                  <p className="text-lg font-semibold text-lilac-600">+28</p>
                </div>
                <div className="bg-white border border-slate-100 rounded-xl p-3 text-center shadow-sm">
                  <p className="text-xs text-slate-400 font-medium mb-1">Este Mês</p>
                  <p className="text-lg font-semibold text-lilac-600">+45</p>
                </div>
              </div>

              <h3 className="text-sm font-medium text-slate-700 mb-3">Últimos Cadastrados</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-lilac-100 text-lilac-600 flex items-center justify-center font-bold text-sm">MB</div>
                  <div>
                    <p className="font-medium text-slate-700 text-sm">Maria Bastos</p>
                    <p className="text-xs text-emerald-500 font-medium">Hoje</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-sm">FC</div>
                  <div>
                    <p className="font-medium text-slate-700 text-sm">Fernanda Castro</p>
                    <p className="text-xs text-slate-400 font-medium">Ontem</p>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* CARD 5: Top Serviço */}
        <Dialog>
          <DialogTrigger asChild>
            <Card className="card-premium border-0 cursor-pointer hover:ring-2 hover:ring-rose-200 transition-all">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-slate-600">Top Serviço</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-medium text-slate-700 mt-2">Limpeza de Pele</div>
                <p className="text-xs text-rose-500 mt-2 font-medium hover:underline">Ver os mais vendidos</p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-2xl border-0 p-0 overflow-hidden bg-white">
            <div className="bg-rose-50 p-6 border-b border-rose-100">
              <DialogTitle className="text-xl font-normal text-slate-700">Serviços Mais Vendidos</DialogTitle>
              <p className="text-sm text-slate-500 mt-1">Ranking deste mês.</p>
            </div>
            <div className="p-0 divide-y divide-slate-100">
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-rose-400">1º</span>
                  <p className="font-medium text-slate-700">Limpeza de Pele</p>
                </div>
                <p className="text-sm text-slate-500">24 agendamentos</p>
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-400">2º</span>
                  <p className="font-medium text-slate-700">Drenagem Linfática</p>
                </div>
                <p className="text-sm text-slate-500">18 agendamentos</p>
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-amber-600">3º</span>
                  <p className="font-medium text-slate-700">Microagulhamento</p>
                </div>
                <p className="text-sm text-slate-500">12 agendamentos</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>

      </div>

      {/* Seção de Próximos Atendimentos */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold text-slate-700 mb-6">Próximos Atendimentos (Hoje)</h2>
        <Card className="card-premium border-0 p-0 overflow-hidden">
          <div className="divide-y divide-slate-100">
            {/* Exemplo de atendimento 1 */}
            <div className="flex items-center justify-between p-5 hover:bg-slate-50/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-2 h-14 bg-emerald-400 rounded-full mt-1"></div>
                <div>
                  <p className="text-lg font-semibold text-slate-700">Amanda Silva</p>
                  <p className="text-sm text-slate-500 mt-1">Limpeza de Pele Profunda</p>
                  <p className="text-xs text-rose-600 font-medium mt-2 bg-rose-50 px-2.5 py-1 rounded-md inline-block border border-rose-100">
                    Obs: vai se atrasar 30 min
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-slate-700">14:00</p>
                <p className="text-sm text-emerald-500 font-medium mt-1">Confirmado</p>
              </div>
            </div>
            
            {/* Exemplo de atendimento 2 */}
            <div className="flex items-center justify-between p-5 hover:bg-slate-50/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-2 h-12 bg-amber-400 rounded-full mt-1"></div>
                <div>
                  <p className="text-lg font-semibold text-slate-700">Beatriz Costa</p>
                  <p className="text-sm text-slate-500 mt-1">Drenagem Linfática</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-slate-700">15:30</p>
                <p className="text-sm text-amber-500 font-medium mt-1">Aguardando</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

    </div>
  )
}
