'use client';
import { useState } from 'react';
import { Copy, ChevronDown, CheckCircle2, FileText, Table, Check, BookOpen, AlertTriangle, DollarSign, Target, Globe, FileBadge } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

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
  "8. Não formaliza CNPJ até validar com clientes pagantes reais."
];

const PRECIFICACOES = [
  { label: "Taxa de Ativação (1º-3º cliente)", value: "R$ 147–197 (Preço Fundador em troca de case)" },
  { label: "Taxa de Ativação (4º em diante)", value: "R$ 297+ (Preço Padrão)" },
  { label: "Mensalidade", value: "R$ 59–79/mês (Hospedagem, manutenção, suporte)" },
  { label: "Custo Fixo", value: "R$ 100/mês (Sua hospedagem) + R$ 3,33/mês por cliente (Domínio)" },
  { label: "Ponto de Equilíbrio", value: "2 clientes ativos já pagam o custo fixo." }
];

const ARGUMENTOS = [
  { title: "Achado no Google, não só no Instagram", text: "Quem procura 'barbearia + bairro' no Google não cai necessariamente no Insta." },
  { title: "Parecer estabelecido", text: "Um site profissional passa uma credibilidade que um perfil sozinho não passa." },
  { title: "Menos fricção pra fechar", text: "Botão direto pro WhatsApp, sem a pessoa precisar rolar o feed pra achar o contato." },
  { title: "Diferenciação local", text: "O concorrente da esquina que já tem isso está um passo à frente." }
];

const SCRIPTS = [
  {
    title: "Mensagem 1 (Envio da Prévia)",
    text: "Oi! Vi o perfil de vocês e gostei muito do trabalho [algo específico]. Eu crio sites pra negócios locais e montei uma prévia de como ficaria um site pro [nome do salão] — usei até fotos de vocês. Posso te mandar o link? Leva 1 minuto pra ver."
  },
  {
    title: "Follow-up 1 (2-3 dias depois)",
    text: "Oi [nome], só voltando aqui — sei que a rotina é corrida! Se quiser dar uma olhada rápida na prévia, o link continua disponível: [link]. Qualquer coisa é só chamar."
  },
  {
    title: "Follow-up 2 (Última tentativa)",
    text: "Sem problema se não for o momento! Deixo por aqui de qualquer forma, caso mude de ideia lá na frente: [link]. Boa sorte com o [nome do salão]!"
  },
  {
    title: "Identificando quem decide",
    text: "Oi, tudo bem? Você é quem cuida da parte de divulgação/site daqui, ou é outra pessoa?"
  }
];

const OBJECTIONS = [
  {
    title: "Já tenho Instagram, não preciso",
    text: "Instagram mostra o trabalho, mas quem pesquisa 'salão perto de mim' no Google nem sempre cai no seu perfil — e você fica refém do algoritmo. O site é o canal que você controla."
  },
  {
    title: "Já tenho Google Meu Negócio",
    text: "O Perfil é ótimo pra aparecer no mapa, mas é básico — não conta a história nem mostra o portfólio completo. O recurso de site automático do Google acabou em 2024."
  },
  {
    title: "Não tenho orçamento agora",
    text: "Sem problema — deixo a prévia salva, qualquer hora que fizer sentido é só chamar. (Marque como Pausado e retome em 1-2 meses)"
  },
  {
    title: "Vou pensar / Sumiu",
    text: "Mande os 2 follow-ups da cadência. Se não responder, siga em frente."
  },
  {
    title: "Meu concorrente não tem e vai bem",
    text: "Tudo bem — esse não é o cliente certo agora. Foque em quem já demonstra vontade de crescer."
  },
  {
    title: "Vou fazer eu mesmo no Wix/Canva",
    text: "Tudo bem também — só pergunte: 'você já tem tempo sobrando pra montar e manter atualizado? Eu cuido disso enquanto você foca no salão.'"
  },
  {
    title: "Preciso falar com meu sócio(a)",
    text: "'Claro! Te mando o link da prévia pra vocês verem juntos — se quiser, mando um resumo curto por escrito pra facilitar a conversa.'"
  }
];

export default function ToolsTab() {
  const [copiedScript, setCopiedScript] = useState<number | null>(null);
  const [openSection, setOpenSection] = useState<string | null>('scripts');

  const copyText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedScript(idx);
    setTimeout(() => setCopiedScript(null), 2000);
  };

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="p-6 pb-24 space-y-6 bg-gray-950 min-h-full">
      <h2 className="text-2xl font-bold text-gray-100 tracking-tight mb-2">Base de Conhecimento</h2>

      {/* Links Rápidos */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <a href="https://docs.google.com/spreadsheets/d/1UQ60qsIWxi8ZOz1VqJbKvPQFX2K6XhFWxnBslCV-ngI/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-3 bg-green-950/20 border border-green-900/50 text-green-400 p-4 rounded-2xl shadow-sm hover:bg-green-950/40 transition-colors">
          <Table className="w-8 h-8 text-green-500" />
          <span className="text-xs font-bold text-center">Planilha CRM</span>
        </a>
        <a href="https://docs.google.com/document/d/1HFgxcPbmneLtlFOZvN0JbAZf9EbaD4uflbpB8SpzSpI/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-3 bg-blue-950/20 border border-blue-900/50 text-blue-400 p-4 rounded-2xl shadow-sm hover:bg-blue-950/40 transition-colors">
          <FileText className="w-8 h-8 text-blue-500" />
          <span className="text-xs font-bold text-center">Docs Base</span>
        </a>
      </div>

      <Accordion title="O Produto & Escopo" icon={<BookOpen className="w-5 h-5 text-pink-400"/>} isOpen={openSection === 'produto'} onClick={() => toggleSection('produto')}>
        <div className="space-y-4">
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
            <h4 className="font-bold text-sm text-pink-400 mb-2">O que está incluído:</h4>
            <ul className="text-sm text-gray-300 space-y-1.5 list-disc pl-4 marker:text-pink-500">
              <li>Página única ou multipágina, mobile-first</li>
              <li>Botão direto de WhatsApp/agendamento</li>
              <li>Galeria de trabalhos com fotos reais do negócio</li>
              <li>Domínio próprio (nomedosalao.com.br)</li>
              <li>Hospedagem</li>
              <li>Ficha básica otimizada pra aparecer no Google</li>
            </ul>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
            <h4 className="font-bold text-sm text-red-400 mb-2">O que NÃO está incluído:</h4>
            <ul className="text-sm text-gray-300 space-y-1.5 list-disc pl-4 marker:text-red-500">
              <li>Loja virtual / pagamento online integrado</li>
              <li>Sistema de agendamento online complexo</li>
              <li>E-mail profissional (pode virar upsell)</li>
              <li>Mais fotos que o limite combinado (ex: até 15 fotos)</li>
              <li>Revisões ilimitadas (combinar ex: 2 rodadas)</li>
            </ul>
          </div>
        </div>
      </Accordion>

      <Accordion title="Checklist da Prévia" icon={<Target className="w-5 h-5 text-indigo-400"/>} isOpen={openSection === 'checklist_previa'} onClick={() => toggleSection('checklist_previa')}>
        <div className="space-y-3">
          <div className="text-sm text-gray-400 mb-2">Rode este checklist ao montar uma prévia personalizada (1 a 2 horas):</div>
          {[
            "Nome real do negócio",
            "3-6 fotos reais tiradas do Instagram público",
            "Botão de WhatsApp já apontando pro número real",
            "Paleta de cores puxada da identidade visual (Instagram/fachada)",
            "Nenhum texto genérico tipo 'lorem ipsum' — escreva pelo menos a headline principal"
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-gray-900/50 p-3 rounded-xl border border-gray-800/50">
              <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <span className="text-sm text-gray-300 font-medium leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </Accordion>

      <Accordion title="Checklist de Qualificação" icon={<Target className="w-5 h-5 text-indigo-400"/>} isOpen={openSection === 'checklist'} onClick={() => toggleSection('checklist')}>
        <div className="space-y-3">
          {CHECKLIST.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-gray-900/50 p-3 rounded-xl border border-gray-800/50">
              <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <span className="text-sm text-gray-300 font-medium leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </Accordion>

      <Accordion title="Scripts de Abordagem" icon={<BookOpen className="w-5 h-5 text-emerald-400"/>} isOpen={openSection === 'scripts'} onClick={() => toggleSection('scripts')}>
        <div className="space-y-4">
          {SCRIPTS.map((script, idx) => (
            <div key={idx} className="bg-gray-900/80 border border-gray-800 rounded-xl p-4 shadow-sm relative">
              <div className="font-bold text-gray-100 text-sm mb-2">{script.title}</div>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">{script.text}</p>
              <button 
                onClick={() => copyText(script.text, idx)}
                className="w-full flex items-center justify-center gap-2 bg-white text-gray-900 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors"
              >
                {copiedScript === idx ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedScript === idx ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
          ))}
        </div>
      </Accordion>

      <Accordion title="Quebra de Objeções" icon={<AlertTriangle className="w-5 h-5 text-orange-400"/>} isOpen={openSection === 'objeccoes'} onClick={() => toggleSection('objeccoes')}>
        <div className="space-y-3">
          {OBJECTIONS.map((obj, idx) => (
            <div key={idx} className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
              <h4 className="font-bold text-sm text-gray-100 mb-2 text-orange-400">{obj.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed">{obj.text}</p>
            </div>
          ))}
        </div>
      </Accordion>

      <Accordion title="Regras Fixas (Não Negociáveis)" icon={<CheckCircle2 className="w-5 h-5 text-red-400"/>} isOpen={openSection === 'regras'} onClick={() => toggleSection('regras')}>
        <div className="space-y-2">
          {REGRAS_FIXAS.map((regra, idx) => (
            <div key={idx} className="text-sm text-gray-300 bg-red-950/10 border border-red-900/30 p-3 rounded-xl leading-relaxed font-medium">
              {regra}
            </div>
          ))}
        </div>
      </Accordion>

      <Accordion title="Precificação e Finanças" icon={<DollarSign className="w-5 h-5 text-green-400"/>} isOpen={openSection === 'preco'} onClick={() => toggleSection('preco')}>
        <div className="space-y-3">
          {PRECIFICACOES.map((p, idx) => (
            <div key={idx} className="flex flex-col bg-gray-900/50 p-3 rounded-xl border border-gray-800">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{p.label}</span>
              <span className="text-sm font-medium text-gray-200">{p.value}</span>
            </div>
          ))}
        </div>
      </Accordion>

      <Accordion title="Argumentos de Venda" icon={<Target className="w-5 h-5 text-purple-400"/>} isOpen={openSection === 'venda'} onClick={() => toggleSection('venda')}>
        <div className="space-y-3">
          {ARGUMENTOS.map((arg, idx) => (
            <div key={idx} className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
              <h4 className="font-bold text-sm text-purple-400 mb-1">{arg.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed">{arg.text}</p>
            </div>
          ))}
        </div>
      </Accordion>

      <Accordion title="Guia Técnico: Hospedagem" icon={<Globe className="w-5 h-5 text-cyan-400"/>} isOpen={openSection === 'tech'} onClick={() => toggleSection('tech')}>
        <div className="text-sm text-gray-300 space-y-4 bg-gray-900/50 p-4 rounded-xl border border-gray-800">
          <p><strong className="text-cyan-400">1. Registro:</strong> Acesse registro.br. Crie conta. Pesquise disponibilidade. Pague R$ 40,00/ano.</p>
          <p><strong className="text-cyan-400">Regra de Ouro:</strong> Registre sempre no CPF/CNPJ do cliente. Ele é o dono, você cuida da técnica.</p>
          <p><strong className="text-cyan-400">2. Apontamento:</strong> No painel da sua hospedagem, crie o "Domínio Adicional". Pegue os Nameservers (ex: ns1.hospedagem.com.br).</p>
          <p><strong className="text-cyan-400">3. DNS:</strong> Volte no registro.br, clique em "Editar DNS" e insira os nameservers. Aguarde a propagação (geralmente poucas horas).</p>
        </div>
      </Accordion>

      <Accordion title="Formalização (MEI/ME)" icon={<FileBadge className="w-5 h-5 text-yellow-400"/>} isOpen={openSection === 'mei'} onClick={() => toggleSection('mei')}>
        <div className="text-sm text-gray-300 space-y-4 bg-gray-900/50 p-4 rounded-xl border border-gray-800">
          <div className="bg-yellow-950/30 text-yellow-500 p-3 rounded-lg border border-yellow-900/50 font-medium">
            Atenção: Criação de sites (CNAE 6201-5/02) NÃO é permitida no MEI. Requer abertura como Microempresa (ME).
          </div>
          <p><strong>Estratégia:</strong> Continue operando informalmente enquanto valida os primeiros clientes. Negócio pequeno pagando por Pix não exige nota fiscal de imediato.</p>
          <p><strong>Quando Formalizar:</strong> Só assuma o custo mensal e a complexidade de um contador + ME quando já tiver clientes pagantes recorrentes que justifiquem a despesa ou quando um cliente grande exigir nota.</p>
        </div>
      </Accordion>
    </div>
  );
}

function Accordion({ title, icon, children, isOpen, onClick }: any) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-sm">
      <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-4 text-left bg-gray-900 hover:bg-gray-800/80 transition-colors"
      >
        <div className="flex items-center gap-3">
          {icon}
          <span className="font-bold text-gray-100 text-sm">{title}</span>
        </div>
        <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-2 border-t border-gray-800/50">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

