"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"

export default function AgendamentosPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedTime, setSelectedTime] = useState("")

  // Formata a data para exibir no título
  const formattedDate = date ? new Intl.DateTimeFormat('pt-BR', { 
    weekday: 'long', day: 'numeric', month: 'long' 
  }).format(date) : ''

  // Formata a data para o input type="date" (YYYY-MM-DD)
  const inputDateString = date 
    ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    : ''

  // Lógica de mock de horários ocupados
  const getBookedTimes = (d: Date | undefined) => {
    if (!d) return [];
    
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const isToday = d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
    const isTomorrow = d.getDate() === tomorrow.getDate() && d.getMonth() === tomorrow.getMonth() && d.getFullYear() === tomorrow.getFullYear();

    if (isToday) return ["09:00", "11:00", "14:00"];
    if (isTomorrow) return ["10:00"];
    return [];
  }

  const bookedTimes = getBookedTimes(date);
  const allTimes = [
    "08:00", "09:00", "10:00", "11:00", "12:00", 
    "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"
  ];

  // Função para renderizar a grade interativa
  const renderSchedule = () => {
    if (!date) return null;
    
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const isToday = 
      date.getDate() === today.getDate() && 
      date.getMonth() === today.getMonth() && 
      date.getFullYear() === today.getFullYear();

    const isTomorrow = 
      date.getDate() === tomorrow.getDate() && 
      date.getMonth() === tomorrow.getMonth() && 
      date.getFullYear() === tomorrow.getFullYear();

    // Se for o dia atual (Hoje)
    if (isToday) {
      return (
        <>
          <div className="flex items-start p-4 hover:bg-slate-50/50 transition-colors">
            <div className="w-20 pt-1">
              <span className="text-slate-500 font-medium">09:00</span>
            </div>
            <div className="flex-1 bg-white border border-slate-100 rounded-xl p-4 shadow-sm flex items-center justify-between ml-4 border-l-4 border-l-rose-400">
              <div>
                <p className="font-medium text-slate-700">Jéssica Alves</p>
                <p className="text-sm text-slate-500">Massagem Relaxante</p>
              </div>
              <div className="text-right">
                <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-medium">Confirmado</span>
              </div>
            </div>
          </div>

          <div className="flex items-center p-4 hover:bg-slate-50/50 transition-colors">
            <div className="w-20">
              <span className="text-slate-400 font-medium">10:00</span>
            </div>
            <div className="flex-1 ml-4 border-2 border-dashed border-slate-200 rounded-xl p-4 flex justify-center items-center">
              <Button variant="ghost" className="text-slate-400 hover:text-rose-500 font-medium text-sm transition-colors flex items-center gap-2" onClick={() => { setSelectedTime("10:00"); setIsDialogOpen(true); }}>
                <span>+</span> Agendar este horário
              </Button>
            </div>
          </div>

          <div className="flex items-start p-4 hover:bg-slate-50/50 transition-colors">
            <div className="w-20 pt-1">
              <span className="text-slate-500 font-medium">11:00</span>
            </div>
            <div className="flex-1 bg-white border border-slate-100 rounded-xl p-4 shadow-sm flex items-center justify-between ml-4 border-l-4 border-l-amber-400">
              <div>
                <p className="font-medium text-slate-700">Mariana Costa</p>
                <p className="text-sm text-slate-500">Design de Sobrancelha</p>
              </div>
              <div className="text-right flex flex-col items-end gap-2">
                <span className="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-xs font-medium">Aguardando</span>
              </div>
            </div>
          </div>

          <div className="flex items-start p-4 hover:bg-slate-50/50 transition-colors opacity-70">
            <div className="w-20 pt-1">
              <span className="text-slate-500 font-medium">14:00</span>
            </div>
            <div className="flex-1 bg-white border border-slate-100 rounded-xl p-4 shadow-sm flex items-center justify-between ml-4 border-l-4 border-l-slate-300">
              <div>
                <p className="font-medium text-slate-700 line-through decoration-slate-300">Amanda Silva</p>
                <p className="text-sm text-slate-500">Limpeza de Pele Profunda</p>
              </div>
              <div className="text-right">
                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-medium">Finalizado</span>
              </div>
            </div>
          </div>
        </>
      )
    }

    // Se for Amanhã
    if (isTomorrow) {
      return (
        <>
          <div className="flex items-center p-4 hover:bg-slate-50/50 transition-colors">
            <div className="w-20">
              <span className="text-slate-400 font-medium">09:00</span>
            </div>
            <div className="flex-1 ml-4 border-2 border-dashed border-slate-200 rounded-xl p-4 flex justify-center items-center">
              <Button variant="ghost" className="text-slate-400 hover:text-rose-500 font-medium text-sm transition-colors flex items-center gap-2" onClick={() => { setSelectedTime("09:00"); setIsDialogOpen(true); }}>
                <span>+</span> Agendar este horário
              </Button>
            </div>
          </div>
          <div className="flex items-start p-4 hover:bg-slate-50/50 transition-colors">
            <div className="w-20 pt-1">
              <span className="text-slate-500 font-medium">10:00</span>
            </div>
            <div className="flex-1 bg-white border border-slate-100 rounded-xl p-4 shadow-sm flex items-center justify-between ml-4 border-l-4 border-l-rose-400">
              <div>
                <p className="font-medium text-slate-700">Carla Mendes</p>
                <p className="text-sm text-slate-500">Drenagem Linfática</p>
              </div>
              <div className="text-right">
                <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-medium">Confirmado</span>
              </div>
            </div>
          </div>
          <div className="p-8 text-center text-slate-400">Restante do dia livre para agendamentos!</div>
        </>
      )
    }

    // Se for qualquer outro dia (Livre)
    return (
      <div className="p-12 text-center flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl">✨</span>
        </div>
        <p className="text-slate-500 font-medium mb-2">Nenhum agendamento para este dia.</p>
        <p className="text-sm text-slate-400 mb-6">A agenda está completamente livre!</p>
        <Button variant="outline" className="border-rose-200 text-rose-500 hover:bg-rose-50 rounded-xl" onClick={() => { setSelectedTime("09:00"); setIsDialogOpen(true); }}>
          Agendar Primeiro Horário
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-normal text-slate-700">Calendário de Agendamentos</h1>
        <Button className="bg-rose-500 hover:bg-rose-600 text-white rounded-xl" onClick={() => { setSelectedTime(""); setIsDialogOpen(true); }}>
          + Novo Agendamento
        </Button>
      </div>

      {/* MODAL DE NOVO AGENDAMENTO */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-2xl border-0 p-0 overflow-hidden bg-white">
          <div className="bg-rose-50 p-6 border-b border-rose-100">
            <DialogTitle className="text-xl font-normal text-slate-700">Novo Agendamento</DialogTitle>
            <p className="text-sm text-slate-500 mt-1">Preencha os dados do cliente e serviço.</p>
          </div>
          
          <div className="p-6 space-y-6">
            
            {/* Cliente e Serviço */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Cliente</label>
                <select className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 transition-all text-slate-600">
                  <option value="">Selecione a cliente...</option>
                  <option value="amanda">Amanda Silva</option>
                  <option value="beatriz">Beatriz Costa</option>
                  <option value="carla">Carla Mendes</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Serviço</label>
                <select className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 transition-all text-slate-600">
                  <option value="">Selecione o serviço...</option>
                  <option value="limpeza">Limpeza de Pele Profunda</option>
                  <option value="drenagem">Drenagem Linfática</option>
                  <option value="sobrancelha">Design de Sobrancelha</option>
                </select>
              </div>
            </div>

            {/* Data e Horários Dinâmicos */}
            <div className="space-y-4 pt-2 border-t border-slate-100">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Data Selecionada</label>
                <input 
                  type="date" 
                  value={inputDateString} 
                  onChange={(e) => {
                    const newDate = new Date(e.target.value + "T12:00:00");
                    if (!isNaN(newDate.getTime())) {
                      setDate(newDate);
                      setSelectedTime(""); // Limpa o horário ao mudar de data
                    }
                  }}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 transition-all text-slate-600" 
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 flex items-center justify-between">
                  <span>Horários Disponíveis</span>
                  <span className="text-xs font-normal text-slate-400">Verde = Livre</span>
                </label>
                
                <div className="grid grid-cols-4 gap-2">
                  {allTimes.map(time => {
                    const isBooked = bookedTimes.includes(time);
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        disabled={isBooked}
                        onClick={(e) => { e.preventDefault(); setSelectedTime(time); }}
                        className={`py-2 text-sm rounded-lg border font-medium transition-all ${
                          isBooked 
                            ? 'bg-rose-50 text-rose-300 border-rose-100 cursor-not-allowed opacity-70' 
                            : isSelected 
                              ? 'bg-emerald-500 text-white border-emerald-600 shadow-sm' 
                              : 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100'
                        }`}
                      >
                        {time}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100">
               <label className="text-sm font-medium text-slate-700">Observações (opcional)</label>
               <textarea rows={2} className="w-full p-3 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 transition-all text-slate-600 resize-none" placeholder="Ex: Cliente vai se atrasar..." />
            </div>
          </div>

          <div className="p-6 pt-0 flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsDialogOpen(false)} className="text-slate-500 hover:text-slate-700">
              Cancelar
            </Button>
            <Button className="bg-rose-500 hover:bg-rose-600 text-white rounded-xl px-6" onClick={() => setIsDialogOpen(false)} disabled={!selectedTime}>
              Salvar Agendamento
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Lado Esquerdo: Calendário */}
        <div className="lg:col-span-4 xl:col-span-3">
          <Card className="card-premium border-0 sticky top-8">
            <CardContent className="p-4 flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border-0"
              />
            </CardContent>
          </Card>
        </div>

        {/* Lado Direito: Grade de Horários */}
        <div className="lg:col-span-8 xl:col-span-9">
          <Card className="card-premium border-0 min-h-[500px]">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-medium text-slate-700 capitalize">
                {formattedDate}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {renderSchedule()}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
