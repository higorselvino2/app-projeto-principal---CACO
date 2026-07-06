'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, ChevronDown, CheckCircle2, FileText, Table, Check, BookOpen, AlertTriangle, DollarSign, Target, Globe, FileBadge, FileSignature, BrainCircuit, Palette } from 'lucide-react';

const CHECKLIST = [
  "Tem Instagram ativo (posts recentes, engajamento)",
  "Não tem site próprio ou o que tem está quebrado",
  "Parece estabelecido (fotos reais de trabalho, avaliações no Google)",
  "Dá pra identificar quem é o responsável",
  "Fica dentro da sua área de deslocamento (para reuniões se precisar)"
];

const REGRAS_FIXAS = [
  "1. Nunca diga que o site 'já está pronto' — sempre 'prévia' ou 'protótipo'.",
  "2. Máximo 2 follow-ups por prospect. Depois disso, silêncio é resposta.",
  "3. Só monta prévia personalizada pra quem passou no checklist de qualificação.",
  "4. Preço de fundador (R$147-197 + R$59/mês) é só pros 3 primeiros clientes.",
  "5. Domínio sempre registrado no CPF/CNPJ do cliente, nunca no seu.",
  "6. Fotos do Instagram na prévia: uso só pra demonstração privada, não indexar.",
  "7. Revisa as métricas toda semana, no mesmo dia, sem pular.",
  "8. Não formaliza CNPJ até validar com clientes pagantes reais.",
  "9. Não usa vulnerabilidades pessoais como alavanca de urgência de venda — trata com humanidade."
];

const PRECIFICACOES = [
  { label: "Taxa de Ativação (1º-3º cliente)", value: "R$ 147–197 (Preço Fundador em troca de case)" },
  { label: "Taxa de Ativação (4º em diante)", value: "R$ 297+ (Preço Padrão)" },
  { label: "Mensalidade", value: "R$ 59–79/mês (Hospedagem, manutenção, suporte)" },
  { label: "Upsell", value: "Parceria com gestor de tráfego (Comissão ou Pacote Combinado)" },
];

export default function ToolsTab() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="h-full flex flex-col pt-6 pb-20 bg-stone-950 overflow-y-auto">
      <div className="px-5 mb-5 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-stone-100 tracking-tight">Ferramentas & Scripts</h2>
      </div>

      <div className="px-5 space-y-4">
        
        <Accordion title="Scripts de Venda (WhatsApp)" icon={<FileText className="w-5 h-5 text-stone-100" />}>
          <div className="space-y-4">
            <div className="bg-stone-900 border border-stone-800 rounded-md p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-stone-100 text-sm">Abordagem Fria (Oportunidade)</span>
                <button onClick={() => handleCopy("Oi [NOME], tudo bem? Acompanho o trabalho de vocês aqui no Instagram e acho sensacional o nível dos serviços. Vi que vocês ainda não têm um site/estão com o site desatualizado. Tomei a liberdade de montar um protótipo de como ficaria um site premium pra vocês. É sem compromisso. Posso mandar o link pra você dar uma olhada?", "cold_approach")} className="text-stone-400 hover:text-stone-200 transition-colors">
                  {copied === 'cold_approach' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-sm text-stone-400">
                &quot;Oi [NOME], tudo bem? Acompanho o trabalho de vocês aqui no Instagram e acho sensacional o nível dos serviços. Vi que vocês ainda não têm um site/estão com o site desatualizado. Tomei a liberdade de montar um protótipo de como ficaria um site premium pra vocês. É sem compromisso. Posso mandar o link pra você dar uma olhada?&quot;
              </p>
            </div>
            
            <div className="bg-stone-900 border border-stone-800 rounded-md p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-stone-100 text-sm">Follow-up 1 (Após 24h)</span>
                <button onClick={() => handleCopy("Oi [NOME], conseguiu dar uma olhada no protótipo que mandei ontem? Sei que a rotina aí deve ser corrida. Se tiver qualquer dúvida sobre como aquilo ali pode trazer mais clientes pra vocês, me dá um toque.", "follow1")} className="text-stone-400 hover:text-stone-200 transition-colors">
                  {copied === 'follow1' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-sm text-stone-400">
                &quot;Oi [NOME], conseguiu dar uma olhada no protótipo que mandei ontem? Sei que a rotina aí deve ser corrida. Se tiver qualquer dúvida sobre como aquilo ali pode trazer mais clientes pra vocês, me dá um toque.&quot;
              </p>
            </div>
          </div>
        </Accordion>

        <Accordion title="Checklist de Qualificação" icon={<Target className="w-5 h-5 text-stone-100" />}>
          <div className="space-y-3">
            <p className="text-sm text-stone-400 mb-2">Antes de gastar tempo montando uma prévia, o cliente precisa ter:</p>
            {CHECKLIST.map((item, idx) => (
              <div key={idx} className="flex gap-2 items-start">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-sm text-stone-300">{item}</span>
              </div>
            ))}
          </div>
        </Accordion>

        <Accordion title="Tabela de Precificação" icon={<DollarSign className="w-5 h-5 text-stone-100" />}>
          <div className="space-y-2">
            {PRECIFICACOES.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center bg-stone-900 border border-stone-800 p-3 rounded-md">
                <span className="text-sm text-stone-300 font-medium">{item.label}</span>
                <span className="text-sm text-amber-500 font-bold">{item.value}</span>
              </div>
            ))}
          </div>
        </Accordion>

        <Accordion title="Diretrizes de Design (Site)" icon={<Palette className="w-5 h-5 text-stone-100" />}>
          <div className="space-y-3 text-sm text-stone-300">
            <p><strong>Menos é mais.</strong></p>
            <ul className="list-disc pl-4 space-y-2 text-stone-400">
              <li>Use apenas 1 ou 2 fontes (ex: Inter para texto, Playfair para títulos de luxo).</li>
              <li>Não use botões com degradês exagerados. Cores sólidas com hover sutil.</li>
              <li>Use fotos REAIS do Instagram do cliente, não fotos de banco de imagem gringo.</li>
              <li>Sempre inclua um botão de WhatsApp flutuante no canto inferior direito.</li>
            </ul>
          </div>
        </Accordion>

        <Accordion title="Como registrar o domínio" icon={<Globe className="w-5 h-5 text-stone-100" />}>
          <div className="text-sm text-stone-300 space-y-4 bg-stone-900 p-4 rounded-md border border-stone-800">
            <p><strong className="text-stone-100">1. Registro:</strong> Acesse registro.br. Crie conta. Pesquise disponibilidade. Pague R$ 40,00/ano.</p>
            <p><strong className="text-stone-100">Regra de Ouro:</strong> Registre sempre no CPF/CNPJ do cliente. Ele é o dono, você cuida da técnica.</p>
            <p><strong className="text-stone-100">2. Apontamento:</strong> No painel da sua hospedagem, crie o &quot;Domínio Adicional&quot;. Pegue os Nameservers (ex: ns1.hospedagem.com.br).</p>
            <p><strong className="text-stone-100">3. DNS:</strong> Volte no registro.br, clique em &quot;Editar DNS&quot; e insira os nameservers. Aguarde a propagação (geralmente poucas horas).</p>
          </div>
        </Accordion>

        <Accordion title="Mandamentos do Projeto" icon={<BookOpen className="w-5 h-5 text-stone-100" />}>
          <div className="space-y-3">
            {REGRAS_FIXAS.map((regra, idx) => (
              <div key={idx} className="flex gap-2 items-start bg-stone-900 p-3 rounded-md border border-stone-800">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-sm text-stone-300 leading-tight">{regra}</span>
              </div>
            ))}
          </div>
        </Accordion>
      </div>
    </div>
  );
}

function Accordion({ title, icon, children }: any) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-stone-800 rounded-lg overflow-hidden bg-stone-900/50">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-stone-950 hover:bg-stone-900 transition-colors"
      >
        <div className="flex items-center gap-3">
          {icon}
          <span className="font-bold text-stone-100">{title}</span>
        </div>
        <ChevronDown className={`w-5 h-5 text-stone-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="p-4 border-t border-stone-800 bg-stone-950">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
