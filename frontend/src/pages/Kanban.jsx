import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import api from '../api';

const statusCores = {
  novo: 'bg-yellow-50 border-yellow-200',
  conversando: 'bg-blue-50 border-blue-200',
  proposta: 'bg-purple-50 border-purple-200',
  fechado: 'bg-green-50 border-green-200',
  perdido: 'bg-red-50 border-red-200',
};

const statusEmoji = {
  novo: '⭐',
  conversando: '💬',
  proposta: '📄',
  fechado: '✅',
  perdido: '❌',
};

export default function Kanban() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const response = await api.get('/leads');
      setLeads(response.data);
    } catch (err) {
      console.error('Erro ao carregar leads:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDragEnd = async (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    const leadId = parseInt(draggableId);
    const novoStatus = destination.droppableId;

    try {
      await api.put(`/leads/${leadId}`, {
        status: novoStatus,
      });

      const leadAtualizado = leads.find((l) => l.id === leadId);
      if (leadAtualizado) {
        leadAtualizado.status = novoStatus;
        setLeads([...leads]);
      }
    } catch (err) {
      console.error('Erro ao atualizar status:', err);
      alert('Erro ao mover lead');
      fetchLeads();
    }
  };

  const leadsPorStatus = {
    novo: leads.filter((l) => l.status === 'novo'),
    conversando: leads.filter((l) => l.status === 'conversando'),
    proposta: leads.filter((l) => l.status === 'proposta'),
    fechado: leads.filter((l) => l.status === 'fechado'),
    perdido: leads.filter((l) => l.status === 'perdido'),
  };

  if (loading) return <div className="p-8 text-center">Carregando Kanban...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Pipeline de Vendas</h1>
        <p className="text-gray-600">Arraste os leads entre os estágios</p>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {Object.entries(leadsPorStatus).map(([status, leads]) => (
            <div key={status} className="flex flex-col">
              <div className="mb-4">
                <h2 className="text-lg font-bold text-gray-700 capitalize mb-2">
                  {statusEmoji[status]} {status}
                </h2>
                <div className="bg-gray-300 px-3 py-1 rounded-full text-sm font-semibold text-gray-700 w-fit">
                  {leads.length} lead{leads.length !== 1 ? 's' : ''}
                </div>
              </div>

              <Droppable droppableId={status}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`flex-1 rounded-lg p-4 min-h-96 transition-colors ${
                      snapshot.isDraggingOver ? 'bg-blue-100' : statusCores[status]
                    } border-2 border-dashed`}
                  >
                    {leads.map((lead, index) => (
                      <Draggable key={lead.id} draggableId={String(lead.id)} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`mb-4 p-4 rounded-lg bg-white shadow transition-all cursor-grab ${
                              snapshot.isDragging ? 'shadow-lg scale-105 bg-blue-50' : ''
                            }`}
                          >
                            <h3 className="font-bold text-gray-800 text-sm mb-1">{lead.nome}</h3>
                            <p className="text-xs text-gray-600 mb-2">{lead.empresa || '-'}</p>

                            {lead.email && (
                              <p className="text-xs text-gray-500 mb-1">📧 {lead.email}</p>
                            )}
                            {lead.telefone && (
                              <p className="text-xs text-gray-500 mb-2">📞 {lead.telefone}</p>
                            )}

                            {lead.valor_estimado > 0 && (
                              <div className="mt-2 bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold">
                                R$ {lead.valor_estimado.toLocaleString('pt-BR')}
                              </div>
                            )}

                            {lead.responsavel_nome && (
                              <div className="mt-2 text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                👤 {lead.responsavel_nome}
                              </div>
                            )}
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {leads.length === 0 && (
                      <div className="flex items-center justify-center h-96 text-gray-400">
                        Solte leads aqui
                      </div>
                    )}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(leadsPorStatus).map(([status, leads]) => {
          const valor = leads.reduce((sum, l) => sum + (l.valor_estimado || 0), 0);
          return (
            <div key={status} className="bg-white rounded-lg shadow p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">{statusEmoji[status]}</p>
              <p className="text-2xl font-bold text-gray-800">{leads.length}</p>
              <p className="text-xs text-gray-600 capitalize">{status}</p>
              {valor > 0 && (
                <p className="text-sm font-bold text-green-600 mt-2">
                  R$ {valor.toLocaleString('pt-BR')}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
