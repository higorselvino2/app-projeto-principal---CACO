'use client';
import { useState } from 'react';
import { Copy, ChevronDown, CheckCircle2, FileText, Table, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CHECKLIST = [
  "Tem Instagram ativo",
  "Não tem site próprio ou está quebrado",
  "Parece estabelecido (fotos reais, avaliações)",
  "Dá pra identificar quem é o responsável",
  "Fica dentro da área de deslocamento"
];

const SCRIPTS = [
  {
    title: "Mensagem 1",
    text: "Oi! Vi o perfil de vocês e gostei muito do trabalho [algo específico que você notou]. Eu crio sites pra negócios locais e montei uma prévia de como ficaria um site pro [nome do salão] — usei até fotos de vocês. Posso te mandar o link? Leva 1 minuto pra ver."
  },
  {
    title: "Follow-up 1 (2-3 dias)",
    text: "Oi [nome], só voltando aqui — sei que a rotina é corrida! Se quiser dar uma olhada rápida na prévia, o link continua disponível: [link]. Qualquer coisa é só chamar."
  },
  {
    title: "Follow-up 2 (Última tentativa)",
    text: "Sem problema se não for o momento! Deixo por aqui de qualquer forma, caso mude de ideia lá na frente: [link]. Boa sorte com o [nome do salão]!"
  }
];

const OBJECTIONS = [
  {
    title: "Já tenho Instagram, não preciso de site",
    text: "Instagram mostra o trabalho, mas quem pesquisa 'salão perto de mim' no Google nem sempre cai no seu perfil — e você fica refém do algoritmo pra aparecer. O site é o canal que você controla."
  },
  {
    title: "Não tenho orçamento agora",
    text: "Sem problema — deixo a prévia salva, qualquer hora que fizer sentido é só chamar."
  },
  {
    title: "Vou fazer eu mesmo no Wix/Canva",
    text: "Tudo bem também — só pergunte: 'você já tem tempo sobrando pra montar e depois manter atualizado? Eu cuido disso enquanto você foca no salão.' Sem forçar, só deixando a real vantagem clara."
  }
];

export default function ToolsTab() {
  const [copiedScript, setCopiedScript] = useState<number | null>(null);
  const [openObjection, setOpenObjection] = useState<number | null>(null);

  const copyText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedScript(idx);
    setTimeout(() => setCopiedScript(null), 2000);
  };

  return (
    <div className="p-6 pb-24 space-y-8 bg-gray-950">
      <h2 className="text-2xl font-bold text-gray-100 tracking-tight">Ferramentas</h2>

      {/* Checklist */}
      <section>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Checklist de Qualificação</h3>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 shadow-sm space-y-3">
          {CHECKLIST.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
              <span className="text-sm text-gray-300 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Scripts */}
      <section>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Scripts Rápidos</h3>
        <div className="space-y-4">
          {SCRIPTS.map((script, idx) => (
            <div key={idx} className="bg-gray-900 border border-gray-800 rounded-2xl p-4 shadow-sm relative">
              <div className="font-semibold text-gray-100 text-sm mb-2">{script.title}</div>
              <p className="text-sm text-gray-400 mb-4 bg-gray-950 p-3 rounded-lg leading-relaxed">{script.text}</p>
              <button 
                onClick={() => copyText(script.text, idx)}
                className="w-full flex items-center justify-center gap-2 bg-white text-gray-900 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-200 transition-colors"
              >
                {copiedScript === idx ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedScript === idx ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Objections */}
      <section>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Quebra de Objeções</h3>
        <div className="space-y-3">
          {OBJECTIONS.map((obj, idx) => {
            const isOpen = openObjection === idx;
            return (
              <div key={idx} className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => setOpenObjection(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <span className="font-semibold text-gray-100 text-sm pr-4">{obj.title}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 text-sm text-gray-400 leading-relaxed border-t border-gray-800 bg-gray-950">
                        {obj.text}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* External Links */}
      <section>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Links Rápidos</h3>
        <div className="grid grid-cols-2 gap-3">
          <a href="https://docs.google.com/spreadsheets" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-3 bg-green-950/20 border border-green-900/50 text-green-400 p-4 rounded-2xl shadow-sm hover:bg-green-950/40 transition-colors">
            <Table className="w-8 h-8 text-green-500" />
            <span className="text-xs font-bold text-center">Planilha de Rastreio</span>
          </a>
          <a href="https://docs.google.com/document" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-3 bg-blue-950/20 border border-blue-900/50 text-blue-400 p-4 rounded-2xl shadow-sm hover:bg-blue-950/40 transition-colors">
            <FileText className="w-8 h-8 text-blue-500" />
            <span className="text-xs font-bold text-center">Documentos Base</span>
          </a>
        </div>
      </section>
    </div>
  );
}
