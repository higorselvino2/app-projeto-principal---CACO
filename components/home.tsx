'use client';
import { useState } from 'react';
import { useLocalStorage } from '@/lib/use-local-storage';
import { CheckCircle2, Circle, Target } from 'lucide-react';

const TASKS_14_DIAS = [
  "Dias 1-2: Montar lista de 15-20 alvos (Google Maps + Insta)",
  "Dias 2-4: Preparar 2-3 exemplos de portfólio genérico",
  "Dias 3-5: Montar prévia personalizada dos 5 primeiros",
  "Dias 5-7: Enviar 'Mensagem 1' para os 5 primeiros",
  "Dias 8-10: Follow-up 1 + qualificar mais 5 alvos",
  "Dias 10-14: Nova leva de 5 prospects + follow-up 2"
];

const TASKS_CONTINUA = [
  "Qualificar 5 a 8 novos alvos na semana.",
  "Enviar 'Mensagem 1' para os novos alvos.",
  "Fazer os follow-ups agendados.",
  "Montar prévias personalizadas para os que responderam.",
  "Revisar métricas semanais."
];

export default function HomeTab() {
  const [completed, setCompleted, isMounted] = useLocalStorage<string[]>('daily_tasks_keys', []);
  const [fase, setFase] = useLocalStorage<'14dias' | 'continua'>('fase_atual', '14dias');

  if (!isMounted) return null;

  const toggleTask = (taskKey: string) => {
    if (completed.includes(taskKey)) {
      setCompleted(completed.filter(k => k !== taskKey));
    } else {
      setCompleted([...completed, taskKey]);
    }
  };

  const tasksToShow = fase === '14dias' ? TASKS_14_DIAS : TASKS_CONTINUA;
  const prefix = fase === '14dias' ? '14d_' : 'cont_';

  return (
    <div className="p-6 pb-20">
      <div className="bg-gray-900 border border-gray-800 text-white p-5 rounded-2xl shadow-lg mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5"><Target className="w-24 h-24" /></div>
        <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-2">Meta da Quinzena</div>
        <div className="font-semibold text-[15px] leading-snug relative z-10 pr-4 text-gray-100">
          "Fechar o 1º cliente a partir de 15-20 contatos qualificados"
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-100 tracking-tight">O que fazer hoje</h2>
        <select 
          value={fase} 
          onChange={(e) => setFase(e.target.value as any)}
          className="bg-gray-900 border border-gray-800 text-sm text-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-gray-700"
        >
          <option value="14dias">Plano 14 Dias</option>
          <option value="continua">Rotina Contínua</option>
        </select>
      </div>

      <div className="space-y-3">
        {tasksToShow.map((task, idx) => {
          const taskKey = `${prefix}${idx}`;
          const isDone = completed.includes(taskKey);
          return (
            <button
              key={taskKey}
              onClick={() => toggleTask(taskKey)}
              className={`w-full flex items-start gap-3 p-4 rounded-2xl border text-left transition-all ${
                isDone 
                  ? 'bg-gray-900/50 border-gray-800/50' 
                  : 'bg-gray-900 border-gray-700 shadow-sm'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-5 h-5 text-gray-500" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-400" />
                )}
              </div>
              <span className={`text-sm font-medium leading-relaxed ${isDone ? 'text-gray-500 line-through' : 'text-gray-200'}`}>
                {task}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
