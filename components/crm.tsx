'use client';
import { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { MessageSquare, Instagram, Plus, Trash2, GripVertical } from 'lucide-react';
import { useLocalStorage } from '@/lib/use-local-storage';

export const COLUMNS = [
  "🆕 Novo contato",
  "📤 Mensagem 1 enviada",
  "⏳ Aguardando resposta",
  "🔁 Follow-up 1 enviado",
  "🔁 Follow-up 2 enviado",
  "✅ Fechado",
  "❌ Não converteu",
  "⏸️ Pausado (retomar em 1-2 meses)",
];

export type ClientCard = {
  id: string;
  name: string;
  whatsapp: string;
  instagram: string;
  column: string;
};

export default function CRMTab() {
  const [cards, setCards, isMounted] = useLocalStorage<ClientCard[]>('crm_cards', []);
  const [isAdding, setIsAdding] = useState(false);
  const [newClient, setNewClient] = useState({ name: '', whatsapp: '', instagram: '' });

  if (!isMounted) return null;

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const updated = cards.map(c => {
      if (c.id === draggableId) {
        return { ...c, column: destination.droppableId };
      }
      return c;
    });
    setCards(updated);
  };

  const addClient = () => {
    if (!newClient.name) return;
    setCards([...cards, {
      id: Date.now().toString(),
      name: newClient.name,
      whatsapp: newClient.whatsapp,
      instagram: newClient.instagram,
      column: COLUMNS[0]
    }]);
    setNewClient({ name: '', whatsapp: '', instagram: '' });
    setIsAdding(false);
  };

  const removeClient = (id: string) => {
    setCards(cards.filter(c => c.id !== id));
  };

  const getCardColor = (col: string) => {
    if (col.includes("Fechado")) return "bg-green-950/20 border-green-900/50";
    if (col.includes("Não converteu")) return "bg-red-950/20 border-red-900/50";
    if (col.includes("Pausado")) return "bg-yellow-950/20 border-yellow-900/50";
    return "bg-gray-800 border-gray-700";
  };

  return (
    <div className="h-full flex flex-col pt-6 pb-20 bg-gray-950">
      <div className="px-5 mb-5 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-100 tracking-tight">Pipeline</h2>
        <button 
          onClick={() => setIsAdding(true)} 
          className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1.5 shadow-sm hover:bg-gray-200 transition-colors"
        >
          <Plus className="w-4 h-4" /> Novo
        </button>
      </div>

      {isAdding && (
        <div className="px-5 mb-5">
          <div className="bg-gray-900 p-4 rounded-2xl shadow-sm border border-gray-800 flex flex-col gap-3">
            <input placeholder="Nome do salão/estúdio" className="border border-gray-700 text-white rounded-lg p-2.5 text-sm bg-gray-950 focus:outline-none focus:ring-1 focus:ring-gray-600 placeholder:text-gray-500" value={newClient.name} onChange={e => setNewClient({...newClient, name: e.target.value})} />
            <input placeholder="WhatsApp (ex: 11999999999)" className="border border-gray-700 text-white rounded-lg p-2.5 text-sm bg-gray-950 focus:outline-none focus:ring-1 focus:ring-gray-600 placeholder:text-gray-500" value={newClient.whatsapp} onChange={e => setNewClient({...newClient, whatsapp: e.target.value})} />
            <input placeholder="Instagram (sem @)" className="border border-gray-700 text-white rounded-lg p-2.5 text-sm bg-gray-950 focus:outline-none focus:ring-1 focus:ring-gray-600 placeholder:text-gray-500" value={newClient.instagram} onChange={e => setNewClient({...newClient, instagram: e.target.value})} />
            <div className="flex gap-2 justify-end mt-2">
              <button onClick={() => setIsAdding(false)} className="text-gray-400 font-medium text-sm px-4 py-2 hover:bg-gray-800 rounded-lg transition-colors">Cancelar</button>
              <button onClick={addClient} className="bg-white text-gray-900 font-bold text-sm px-5 py-2 rounded-lg hover:bg-gray-200 transition-colors">Salvar</button>
            </div>
          </div>
        </div>
      )}

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex overflow-x-auto gap-4 px-5 pb-8 h-full snap-x snap-mandatory hide-scrollbar">
          {COLUMNS.map(col => {
            const colCards = cards.filter(c => c.column === col);
            return (
              <div key={col} className="min-w-[280px] w-[280px] snap-center bg-gray-900/50 rounded-2xl p-3 flex flex-col h-full max-h-[calc(100vh-14rem)] border border-gray-800/50">
                <div className="text-sm font-semibold text-gray-300 mb-3 flex justify-between items-center px-1">
                  {col}
                  <span className="bg-gray-800 border border-gray-700 text-gray-400 text-xs px-2 py-0.5 rounded-full font-bold shadow-sm">{colCards.length}</span>
                </div>
                <Droppable droppableId={col}>
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} className="flex-1 overflow-y-auto space-y-3 min-h-[150px] p-1">
                      {colCards.map((card, index) => (
                        <Draggable key={card.id} draggableId={card.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className={`p-3.5 rounded-xl border shadow-sm flex flex-col gap-3 transition-colors ${getCardColor(col)} ${snapshot.isDragging ? 'shadow-2xl ring-2 ring-white/20' : ''}`}
                            >
                              <div className="flex justify-between items-start gap-2">
                                <div className="flex items-start gap-2 flex-1">
                                  <div {...provided.dragHandleProps} className="mt-0.5 text-gray-500 hover:text-gray-300">
                                    <GripVertical className="w-4 h-4" />
                                  </div>
                                  <span className="font-semibold text-[14px] text-gray-100 leading-tight">{card.name}</span>
                                </div>
                                <button onClick={() => removeClient(card.id)} className="text-gray-500 hover:text-red-400 transition-colors p-1 -mr-1 -mt-1"><Trash2 className="w-3.5 h-3.5" /></button>
                              </div>
                              <div className="flex gap-2">
                                {card.whatsapp && (
                                  <a href={`https://wa.me/${card.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex-1 flex justify-center items-center gap-1.5 bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors">
                                    <MessageSquare className="w-3.5 h-3.5" /> WHATSAPP
                                  </a>
                                )}
                                {card.instagram && (
                                  <a href={`https://instagram.com/${card.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="flex-1 flex justify-center items-center gap-1.5 bg-[#E1306C]/20 hover:bg-[#E1306C]/30 text-[#E1306C] py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors">
                                    <Instagram className="w-3.5 h-3.5" /> INSTA
                                  </a>
                                )}
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}
