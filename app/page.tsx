'use client';
import { useState } from 'react';
import HomeTab from '@/components/home';
import CRMTab from '@/components/crm';
import ToolsTab from '@/components/tools';
import MetricsTab from '@/components/metrics';
import MuralTab from '@/components/mural';
import { CheckSquare, Kanban, Wrench, BarChart3, Flame } from 'lucide-react';

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  if (!hasStarted) {
    return (
      <div className="mx-auto max-w-md h-[100dvh] flex flex-col items-center justify-center bg-gray-950 text-gray-100 p-8 text-center shadow-2xl border-x border-gray-900 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="z-10 flex flex-col items-center justify-center h-full max-w-sm mx-auto space-y-12">
          <div className="space-y-6">
            <h1 className="text-3xl font-serif text-gray-200 leading-tight">
              "Tudo o que a mente humana pode conceber e acreditar, ela pode conquistar."
            </h1>
            <p className="text-gray-400 font-bold tracking-widest uppercase text-xs">
              — Napoleon Hill, Quem Pensa Enriquece
            </p>
          </div>
          <button 
            onClick={() => setHasStarted(true)}
            className="bg-white text-gray-950 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:scale-105 active:scale-95 w-full"
          >
            Bora começar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md h-[100dvh] flex flex-col bg-gray-950 text-gray-100 shadow-2xl relative overflow-hidden font-sans border-x border-gray-900">
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'home' && <HomeTab />}
        {activeTab === 'crm' && <CRMTab />}
        {activeTab === 'tools' && <ToolsTab />}
        {activeTab === 'metrics' && <MetricsTab />}
        {activeTab === 'mural' && <MuralTab />}
      </div>

      <div className="absolute bottom-0 w-full h-[72px] bg-gray-950/90 backdrop-blur-md border-t border-gray-900 flex justify-around items-center px-2 z-50 pb-2 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
        <NavBtn tab="home" current={activeTab} set={setActiveTab} icon={<CheckSquare className="w-5 h-5"/>} label="Hoje" />
        <NavBtn tab="crm" current={activeTab} set={setActiveTab} icon={<Kanban className="w-5 h-5"/>} label="Pipeline" />
        <NavBtn tab="tools" current={activeTab} set={setActiveTab} icon={<Wrench className="w-5 h-5"/>} label="Ferramentas" />
        <NavBtn tab="metrics" current={activeTab} set={setActiveTab} icon={<BarChart3 className="w-5 h-5"/>} label="Métricas" />
        <NavBtn tab="mural" current={activeTab} set={setActiveTab} icon={<Flame className="w-5 h-5"/>} label="Mural" />
      </div>
    </div>
  );
}

function NavBtn({ tab, current, set, icon, label }: any) {
  const isActive = current === tab;
  return (
    <button 
      onClick={() => set(tab)} 
      className={`flex flex-col items-center justify-center w-full h-full gap-1.5 transition-colors ${
        isActive ? 'text-white' : 'text-gray-600 hover:text-gray-400'
      }`}
    >
      <div className={`${isActive ? 'scale-110 text-white' : 'scale-100'} transition-all duration-200`}>
        {icon}
      </div>
      <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>{label}</span>
    </button>
  );
}
