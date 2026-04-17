import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

function getScoreColor(score) {
  if (score >= 80) return 'bg-green-100 border-green-300 text-green-800';
  if (score >= 60) return 'bg-blue-100 border-blue-300 text-blue-800';
  if (score >= 40) return 'bg-yellow-100 border-yellow-300 text-yellow-800';
  if (score >= 20) return 'bg-orange-100 border-orange-300 text-orange-800';
  return 'bg-red-100 border-red-300 text-red-800';
}

function getScoreEmoji(score) {
  if (score >= 80) return '🔥';
  if (score >= 60) return '⭐';
  if (score >= 40) return '📈';
  if (score >= 20) return '⏳';
  return '❌';
}

function getScoreText(score) {
  if (score >= 80) return 'Quente - Pronto para fechar!';
  if (score >= 60) return 'Promissor - Continuar negociando';
  if (score >= 40) return 'Em progresso - Qualificar mais';
  if (score >= 20) return 'Frio - Precisa de ação';
  return 'Perdido - Considerar arquivar';
}

export default function LeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const [novaNota, setNovaNota] = useState('');
  const [score, setScore] = useState(null);

  useEffect(() => {
    fetchLead();
  }, [id]);

  const fetchLead = async () => {
    try {
      const response = await api.get(`/leads/${id}`);
      setLead(response.data);
      setFormData(response.data);

      // Buscar score
      const scoreResponse = await api.get(`/leads/${id}/score`);
      setScore(scoreResponse.data.score);
    } catch (err) {
      console.error('Erro ao carregar lead:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSalvar = async () => {
    try {
      await api.put(`/leads/${id}`, formData);
      setEditMode(false);
      fetchLead();
      alert('Lead atualizado com sucesso!');
    } catch (err) {
      alert('Erro ao atualizar lead');
    }
  };

  const handleAdicionarNota = async () => {
    if (!novaNota.trim()) return;
    try {
      await api.post(`/leads/${id}/notas`, { descricao: novaNota, tipo: 'nota' });
      setNovaNota('');
      fetchLead();
    } catch (err) {
      alert('Erro ao adicionar nota');
    }
  };

  if (loading) return <div className="p-8 text-center">Carregando...</div>;
  if (!lead) return <div className="p-8 text-center">Lead não encontrado</div>;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">{lead.nome}</h1>
        <button
          onClick={() => navigate(-1)}
          className="text-gray-600 hover:text-gray-800"
        >
          ← Voltar
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Informações do Lead */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Informações</h2>
              <button
                onClick={() => setEditMode(!editMode)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                {editMode ? 'Cancelar' : 'Editar'}
              </button>
            </div>

            {editMode ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                  <input
                    type="text"
                    value={formData.nome || ''}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={formData.email || ''}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                    <input
                      type="text"
                      value={formData.telefone || ''}
                      onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Empresa</label>
                    <input
                      type="text"
                      value={formData.empresa || ''}
                      onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={formData.status || 'novo'}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    >
                      <option value="novo">Novo</option>
                      <option value="conversando">Conversando</option>
                      <option value="proposta">Proposta</option>
                      <option value="fechado">Fechado</option>
                      <option value="perdido">Perdido</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Valor Estimado</label>
                  <input
                    type="number"
                    value={formData.valor_estimado || 0}
                    onChange={(e) => setFormData({ ...formData, valor_estimado: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  onClick={handleSalvar}
                  className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Salvar Alterações
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium">{lead.email || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Telefone</p>
                    <p className="font-medium">{lead.telefone || '-'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Empresa</p>
                    <p className="font-medium">{lead.empresa || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="font-medium capitalize">{lead.status}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Valor Estimado</p>
                  <p className="font-medium">R$ {(lead.valor_estimado || 0).toLocaleString('pt-BR')}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className={`bg-white rounded-lg shadow p-6 mb-6 border-2 ${score ? getScoreColor(score) : 'border-gray-200'}`}>
            <h3 className="font-bold text-gray-800 mb-4">🤖 Score de Fechamento</h3>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">{score ? `${score}` : '-'}</div>
              <div className="text-3xl mb-2">{score ? getScoreEmoji(score) : '⏳'}</div>
              <p className="font-semibold text-gray-800 mb-2">{score ? getScoreText(score) : 'Calculando...'}</p>

              {score && (
                <div className="mt-4">
                  <div className="w-full bg-gray-300 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all ${
                        score >= 80 ? 'bg-green-500' :
                        score >= 60 ? 'bg-blue-500' :
                        score >= 40 ? 'bg-yellow-500' :
                        score >= 20 ? 'bg-orange-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${score}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-4">Informações Adicionais</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-600">Responsável</p>
                <p className="font-medium">{lead.responsavel_nome || '-'}</p>
              </div>
              <div>
                <p className="text-gray-600">Criado em</p>
                <p className="font-medium">{new Date(lead.criado_em).toLocaleDateString('pt-BR')}</p>
              </div>
              <div>
                <p className="text-gray-600">Atualizado em</p>
                <p className="font-medium">{new Date(lead.atualizado_em).toLocaleDateString('pt-BR')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Histórico */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Histórico e Notas</h2>

        <div className="mb-6 pb-6 border-b">
          <div className="flex gap-2">
            <input
              type="text"
              value={novaNota}
              onChange={(e) => setNovaNota(e.target.value)}
              placeholder="Adicionar uma nota..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={handleAdicionarNota}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Adicionar
            </button>
          </div>
        </div>

        {lead.historico && lead.historico.length > 0 ? (
          <div className="space-y-4">
            {lead.historico.map((item) => (
              <div key={item.id} className="border-l-4 border-blue-500 pl-4">
                <div className="flex justify-between mb-1">
                  <p className="font-semibold text-gray-800 capitalize">{item.tipo}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(item.criado_em).toLocaleDateString('pt-BR')} às{' '}
                    {new Date(item.criado_em).toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <p className="text-sm text-gray-600 mb-1">{item.usuario_nome}</p>
                <p className="text-gray-700">{item.descricao}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">Nenhuma nota ou histórico ainda</p>
        )}
      </div>
    </div>
  );
}
