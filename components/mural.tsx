'use client';
import { useState, useEffect } from 'react';
import { useLocalStorage } from '@/lib/use-local-storage';
import { Flame, Target, Trophy, Crosshair, ArrowRight } from 'lucide-react';

export default function MuralTab() {
  const [goals, setGoals, isMounted] = useLocalStorage<string[]>('mural_goals', [
    "Fechar meu primeiro cliente.",
    "Bater R$ 3.000 de receita recorrente.",
    "Ter 10 clientes ativos no portfólio."
  ]);
  const [newGoal, setNewGoal] = useState('');
  
  if (!isMounted) return null;

  const addGoal = () => {
    if (newGoal.trim()) {
      setGoals([...goals, newGoal.trim()]);
      setNewGoal('');
    }
  };

  const removeGoal = (idx: number) => {
    setGoals(goals.filter((_, i) => i !== idx));
  };

  return (
    <div className="p-6 pb-24 bg-stone-950 min-h-full flex flex-col gap-8">
      <div className="text-center space-y-4 mt-4">
        <h2 className="text-2xl font-bold text-stone-100 tracking-tight font-serif italic">Mural</h2>
        <p className="text-sm text-stone-400 font-mono tracking-tighter uppercase">&quot;Tudo o que a mente conceber...&quot;</p>
      </div>

      <div className="bg-stone-900 border-l-4 border-l-amber-600 rounded-sm p-6 relative overflow-hidden border-y border-r border-y-stone-800 border-r-stone-800">
        <div className="absolute -right-4 -top-4 opacity-5">
          <Target className="w-32 h-32 text-stone-100" />
        </div>
        <h3 className="text-stone-500 text-xs font-mono font-bold uppercase tracking-widest mb-2">Meta Central</h3>
        <p className="text-stone-100 font-bold text-lg leading-snug relative z-10">
          &quot;Fechar o 1º cliente a partir de 15-20 contatos qualificados.&quot;
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-mono font-bold text-stone-500 uppercase tracking-widest flex items-center gap-2">
          Objetivos Diários
        </h3>
        
        <div className="space-y-2">
          {goals.map((goal, idx) => (
            <div key={idx} className="bg-stone-900 border border-stone-800 p-4 rounded-sm flex items-start justify-between gap-3 group">
              <div className="flex items-start gap-3">
                <Crosshair className="w-5 h-5 text-amber-600/50 shrink-0 mt-0.5" />
                <span className="text-stone-200 text-sm leading-relaxed">{goal}</span>
              </div>
              <button onClick={() => removeGoal(idx)} className="text-stone-600 hover:text-red-400 transition-colors">
                &times;
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mt-4">
          <input 
            type="text" 
            value={newGoal}
            onChange={e => setNewGoal(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addGoal()}
            placeholder="Adicionar novo objetivo..." 
            className="flex-1 bg-stone-950 border border-stone-800 rounded-sm px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-amber-600 placeholder:text-stone-600"
          />
          <button 
            onClick={addGoal}
            className="bg-amber-600 text-stone-950 px-4 rounded-sm hover:bg-amber-500 transition-colors font-bold"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
