'use client';
import { useState, useEffect } from 'react';
import { useLocalStorage } from '@/lib/use-local-storage';
import { Flame, Target, Trophy, Crosshair, ArrowRight } from 'lucide-react';

export default function MuralTab() {
  const [goals, setGoals] = useLocalStorage<string[]>('mural_goals', [
    "Fechar meu primeiro cliente.",
    "Bater R$ 3.000 de receita recorrente.",
    "Ter 10 clientes ativos no portfólio."
  ]);
  const [newGoal, setNewGoal] = useState('');
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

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
    <div className="p-6 pb-24 bg-gray-950 min-h-full flex flex-col gap-8">
      <div className="text-center space-y-4 mt-4">
        <div className="mx-auto w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mb-2 shadow-[0_0_30px_rgba(249,115,22,0.3)]">
          <Flame className="w-8 h-8 text-orange-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-100 tracking-tight">Mural de Visão</h2>
        <p className="text-sm text-gray-400 italic">"Tudo o que a mente humana pode conceber e acreditar, ela pode conquistar."</p>
      </div>

      <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 shadow-xl relative overflow-hidden border border-indigo-800">
        <div className="absolute -right-4 -top-4 opacity-20">
          <Target className="w-32 h-32" />
        </div>
        <h3 className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-2">Meta da Quinzena</h3>
        <p className="text-white font-bold text-lg leading-snug relative z-10">
          "Fechar o 1º cliente a partir de 15-20 contatos qualificados."
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
          <Trophy className="w-4 h-4 text-yellow-500" />
          Minhas Metas
        </h3>
        
        <div className="space-y-3">
          {goals.map((goal, idx) => (
            <div key={idx} className="bg-gray-900 border border-gray-800 p-4 rounded-xl flex items-start justify-between gap-3 group">
              <div className="flex items-start gap-3">
                <Crosshair className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
                <span className="text-gray-200 font-medium text-sm leading-relaxed">{goal}</span>
              </div>
              <button onClick={() => removeGoal(idx)} className="text-gray-600 hover:text-red-400">
                &times;
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mt-2">
          <input 
            type="text" 
            value={newGoal}
            onChange={e => setNewGoal(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addGoal()}
            placeholder="Adicionar nova meta..." 
            className="flex-1 bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
          <button 
            onClick={addGoal}
            className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-500 transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
