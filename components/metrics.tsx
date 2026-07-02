'use client';
import { useLocalStorage } from '@/lib/use-local-storage';

export default function MetricsTab() {
  const [metrics, setMetrics, isMounted] = useLocalStorage('weekly_metrics', {
    qualificados: 0,
    enviadas: 0,
    respostas: 0,
    fechados: 0
  });

  if (!isMounted) return null;

  const updateMetric = (key: keyof typeof metrics, value: string) => {
    const num = parseInt(value) || 0;
    setMetrics({ ...metrics, [key]: num });
  };

  return (
    <div className="p-6 pb-24 bg-gray-950">
      <h2 className="text-2xl font-bold text-gray-100 mb-6 tracking-tight">Métricas da Semana</h2>
      
      <div className="space-y-4">
        <MetricCard 
          label="Contatos Qualificados" 
          value={metrics.qualificados} 
          onChange={(val: string) => updateMetric('qualificados', val)}
          color="bg-blue-950/30 border-blue-900/50"
          textColor="text-blue-400"
        />
        <MetricCard 
          label="Mensagens Enviadas" 
          value={metrics.enviadas} 
          onChange={(val: string) => updateMetric('enviadas', val)}
          color="bg-purple-950/30 border-purple-900/50"
          textColor="text-purple-400"
        />
        <MetricCard 
          label="Respostas Positivas" 
          value={metrics.respostas} 
          onChange={(val: string) => updateMetric('respostas', val)}
          color="bg-orange-950/30 border-orange-900/50"
          textColor="text-orange-400"
        />
        <MetricCard 
          label="Clientes Fechados" 
          value={metrics.fechados} 
          onChange={(val: string) => updateMetric('fechados', val)}
          color="bg-green-950/30 border-green-900/50"
          textColor="text-green-400"
        />
      </div>

      <div className="mt-8 bg-gray-900 border border-gray-800 text-white p-5 rounded-2xl shadow-xl">
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">Resumo de Conversão</h3>
        <div className="flex justify-between items-center pb-3 border-b border-gray-800">
          <span className="text-sm text-gray-400">Taxa de Resposta</span>
          <span className="font-bold text-lg text-gray-100">
            {metrics.enviadas > 0 ? Math.round((metrics.respostas / metrics.enviadas) * 100) : 0}%
          </span>
        </div>
        <div className="flex justify-between items-center pt-3">
          <span className="text-sm text-gray-400">Taxa de Fechamento</span>
          <span className="font-bold text-lg text-green-400">
            {metrics.respostas > 0 ? Math.round((metrics.fechados / metrics.respostas) * 100) : 0}%
          </span>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, onChange, color, textColor }: any) {
  return (
    <div className={`flex items-center justify-between p-5 rounded-2xl border ${color} shadow-sm`}>
      <span className={`font-semibold text-sm ${textColor}`}>{label}</span>
      <input 
        type="number" 
        value={value || ''} 
        onChange={(e) => onChange(e.target.value)}
        className="w-20 text-center bg-gray-950 border border-gray-800 rounded-lg p-2 font-bold text-lg text-gray-100 focus:outline-none focus:ring-1 focus:ring-gray-600 shadow-sm"
        min="0"
      />
    </div>
  );
}
