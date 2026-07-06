'use client';
import { useState, useEffect } from 'react';
import { useLocalStorage } from '@/lib/use-local-storage';
import { CheckCircle2, Circle, Target, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';

const PLANO_14_DIAS = [
  { day: 1, title: "Dia 1: Pesquisa e Qualificação", tasks: ["Definir área de atuação e pesquisar no Google Maps.", "Listar 15 alvos na Planilha de Rastreio.", "Passar os 15 pelo Checklist de Qualificação."] },
  { day: 2, title: "Dia 2: Preparação de Base", tasks: ["Criar/configurar WhatsApp Business (Catálogo e Respostas).", "Preparar 2 exemplos de portfólio genérico.", "Atualizar CRM com os contatos qualificados."] },
  { day: 3, title: "Dia 3: Prévias (Parte 1)", tasks: ["Montar prévia personalizada para o Alvo 1.", "Montar prévia personalizada para o Alvo 2."] },
  { day: 4, title: "Dia 4: Prévias (Parte 2)", tasks: ["Montar prévia personalizada para o Alvo 3.", "Montar prévia personalizada para o Alvo 4.", "Montar prévia personalizada para o Alvo 5."] },
  { day: 5, title: "Dia 5: Abordagem", tasks: ["Enviar 'Mensagem 1' (com link) para os 5 primeiros alvos.", "Arrastar cards no CRM para 'Mensagem 1 enviada'.", "Qualificar +5 alvos novos e adicionar na planilha."] },
  { day: 6, title: "Dia 6: Novas Prévias", tasks: ["Montar prévia personalizada para Alvo 6.", "Montar prévia personalizada para Alvo 7.", "Montar prévia personalizada para Alvo 8."] },
  { day: 7, title: "Dia 7: Follow-up & Envio", tasks: ["Enviar Follow-up 1 para quem não respondeu da leva 1.", "Enviar 'Mensagem 1' para os alvos 6, 7 e 8.", "Atualizar CRM."] },
  { day: 8, title: "Dia 8: Volume", tasks: ["Montar prévia para Alvo 9 e 10.", "Enviar 'Mensagem 1' para Alvo 9 e 10.", "Qualificar +5 alvos novos e adicionar na planilha."] },
  { day: 9, title: "Dia 9: Últimas Tentativas", tasks: ["Enviar Follow-up 2 (última tentativa) para leva 1.", "Enviar Follow-up 1 para leva 2.", "Atualizar CRM (fechados ou não converteu)."] },
  { day: 10, title: "Dia 10: Prévias Leva 3", tasks: ["Montar prévias para alvos 11, 12 e 13."] },
  { day: 11, title: "Dia 11: Prévias e Envios", tasks: ["Montar prévias para alvos 14 e 15.", "Enviar 'Mensagem 1' para alvos 11 a 15."] },
  { day: 12, title: "Dia 12: Acompanhamento", tasks: ["Enviar Follow-up 2 para leva 2.", "Enviar Follow-up 1 para leva 3."] },
  { day: 13, title: "Dia 13: Quebra de Objeções", tasks: ["Responder interessados, quebrar objeções.", "Marcar calls ou enviar resumos por escrito se pedirem."] },
  { day: 14, title: "Dia 14: Fechamento", tasks: ["Enviar Follow-up 2 para leva 3.", "Preencher a aba de 'Métricas da Semana'.", "Avaliar resultados: ajustar scripts ou qualificação se necessário."] }
];

const ROTINA_CONTINUA = [
  { day: 1, title: "Segunda-feira", tasks: ["Qualificar 5 a 8 novos alvos.", "Montar 2 prévias personalizadas para os melhores."] },
  { day: 2, title: "Terça-feira", tasks: ["Montar mais 2 ou 3 prévias personalizadas.", "Enviar 'Mensagem 1' para os alvos da semana."] },
  { day: 3, title: "Quarta-feira", tasks: ["Fazer Follow-up 1 dos envios de terça.", "Responder mensagens e quebrar objeções."] },
  { day: 4, title: "Quinta-feira", tasks: ["Fazer Follow-up 2 (última tentativa) dos contatos da semana anterior.", "Revisar CRM (Mover para Pausado ou Não Converteu)."] },
  { day: 5, title: "Sexta-feira", tasks: ["Preencher Métricas da Semana.", "Organizar a lista e contatos para a próxima segunda."] }
];

export default function HomeTab() {
  const [completed, setCompleted, isMounted] = useLocalStorage<string[]>('daily_tasks_keys_v2', []);
  const [fase, setFase] = useLocalStorage<'14dias' | 'continua'>('fase_atual_v2', '14dias');
  
  // Control the active day being viewed
  const [activeDayIndex, setActiveDayIndex] = useLocalStorage<number>('active_day_index', 0);

  if (!isMounted) return null;

  const currentPlan = fase === '14dias' ? PLANO_14_DIAS : ROTINA_CONTINUA;
  const currentDayData = currentPlan[activeDayIndex] || currentPlan[0];
  const maxDays = currentPlan.length;

  const toggleTask = (taskKey: string) => {
    if (completed.includes(taskKey)) {
      setCompleted(completed.filter(k => k !== taskKey));
    } else {
      setCompleted([...completed, taskKey]);
    }
  };

  const nextDay = () => {
    if (activeDayIndex < maxDays - 1) setActiveDayIndex(activeDayIndex + 1);
  };

  const prevDay = () => {
    if (activeDayIndex > 0) setActiveDayIndex(activeDayIndex - 1);
  };

  const prefix = fase === '14dias' ? `14d_day${currentDayData.day}_` : `cont_day${currentDayData.day}_`;

  return (
    <div className="p-6 pb-20 bg-stone-950 min-h-full">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-stone-100 tracking-tight">O que fazer hoje</h2>
        <div className="bg-stone-900 border border-stone-800 rounded-sm p-1 flex">
          <button 
            onClick={() => { setFase('14dias'); setActiveDayIndex(0); }}
            className={`px-3 py-1.5 text-xs font-bold rounded-sm transition-colors ${fase === '14dias' ? 'bg-amber-600 text-stone-950' : 'text-stone-400 hover:text-stone-200'}`}
          >
            Início (14 Dias)
          </button>
          <button 
            onClick={() => { setFase('continua'); setActiveDayIndex(0); }}
            className={`px-3 py-1.5 text-xs font-bold rounded-sm transition-colors ${fase === 'continua' ? 'bg-amber-600 text-stone-950' : 'text-stone-400 hover:text-stone-200'}`}
          >
            Rotina (Semanal)
          </button>
        </div>
      </div>

      {/* Day Navigation */}
      <div className="flex items-center justify-between bg-stone-900 border border-stone-800 rounded-md p-4 mb-6">
        <button 
          onClick={prevDay} 
          disabled={activeDayIndex === 0}
          className="p-2 text-stone-400 hover:text-white disabled:opacity-30 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="text-center">
          <div className="text-[10px] font-mono text-amber-500 uppercase tracking-widest mb-1 flex items-center justify-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5" />
            {fase === '14dias' ? `Dia ${currentDayData.day} de 14` : 'Agenda'}
          </div>
          <div className="font-bold text-stone-100 text-base">
            {currentDayData.title.split(': ')[1] || currentDayData.title}
          </div>
        </div>

        <button 
          onClick={nextDay} 
          disabled={activeDayIndex === maxDays - 1}
          className="p-2 text-stone-400 hover:text-white disabled:opacity-30 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <div className="mb-4">
        <p className="text-xs text-stone-400 font-medium">
          * Desenhado para levar no máximo <strong>4 horas</strong> por dia. Foco na execução rápida.
        </p>
      </div>

      <div className="space-y-2">
        {currentDayData.tasks.map((task, idx) => {
          const taskKey = `${prefix}${idx}`;
          const isDone = completed.includes(taskKey);
          return (
            <button
              key={taskKey}
              onClick={() => toggleTask(taskKey)}
              className={`w-full flex items-start gap-3 p-4 rounded-md border text-left transition-colors ${
                isDone 
                  ? 'bg-stone-900/30 border-stone-800/50' 
                  : 'bg-stone-900 border-stone-800 hover:bg-stone-800/80'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-5 h-5 text-amber-600" />
                ) : (
                  <Circle className="w-5 h-5 text-stone-600" />
                )}
              </div>
              <span className={`text-sm leading-relaxed ${isDone ? 'text-stone-500 line-through' : 'text-stone-200'}`}>
                {task}
              </span>
            </button>
          );
        })}
      </div>
      
      {/* Progress Indicator */}
      <div className="mt-8">
        <div className="flex justify-between text-xs font-mono text-stone-500 mb-2">
          <span>PROGRESSO</span>
          <span>{currentDayData.tasks.filter((_, i) => completed.includes(`${prefix}${i}`)).length} / {currentDayData.tasks.length}</span>
        </div>
        <div className="h-1.5 w-full bg-stone-900 rounded-none overflow-hidden border border-stone-800">
          <div 
            className="h-full bg-amber-600 transition-all duration-500 ease-out"
            style={{ width: `${(currentDayData.tasks.filter((_, i) => completed.includes(`${prefix}${i}`)).length / currentDayData.tasks.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
