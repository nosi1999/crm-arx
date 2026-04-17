import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtroStatus, setFiltroStatus] = useState('');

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

  const leadsFiltered = filtroStatus
    ? leads.filter((lead) => lead.status === filtroStatus)
    : leads;

  const statusCores = {
    novo: 'bg-yellow-100 text-yellow-800',
    conversando: 'bg-blue-100 text-blue-800',
    proposta: 'bg-purple-100 text-purple-800',
    fechado: 'bg-green-100 text-green-800',
    perdido: 'bg-red-100 text-red-800',
  };

  if (loading) return <div className="p-8 text-center">Carregando...</div>;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Leads</h1>
        <Link
          to="/leads/novo"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          ➕ Novo Lead
        </Link>
      </div>

      {/* Filtro de Status */}
      <div className="mb-6 flex gap-2 flex-wrap">
        <button
          onClick={() => setFiltroStatus('')}
          className={`px-4 py-2 rounded-lg ${
            filtroStatus === ''
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Todos ({leads.length})
        </button>
        {['novo', 'conversando', 'proposta', 'fechado', 'perdido'].map((status) => {
          const count = leads.filter((l) => l.status === status).length;
          return (
            <button
              key={status}
              onClick={() => setFiltroStatus(status)}
              className={`px-4 py-2 rounded-lg capitalize ${
                filtroStatus === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {status} ({count})
            </button>
          );
        })}
      </div>

      {/* Tabela de Leads */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {leadsFiltered.length === 0 ? (
          <div className="p-8 text-center text-gray-600">Nenhum lead encontrado</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Nome</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Empresa</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Valor</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Ações</th>
              </tr>
            </thead>
            <tbody>
              {leadsFiltered.map((lead) => (
                <tr key={lead.id} className="border-b hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{lead.nome}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{lead.empresa || '-'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{lead.email || '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusCores[lead.status] || 'bg-gray-100'}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    R$ {lead.valor_estimado?.toLocaleString('pt-BR') || '0'}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <Link
                      to={`/leads/${lead.id}`}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Ver Detalhes →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
