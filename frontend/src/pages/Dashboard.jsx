import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/leads/dashboard/stats');
      setStats(response.data);
    } catch (err) {
      console.error('Erro ao carregar estatísticas:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Carregando...</div>;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Bem-vindo, {usuario.nome}!</h1>
        <p className="text-gray-600">Dashboard do CRM ARX Partners</p>
      </div>

      {/* Cartões de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <div className="text-gray-600 text-sm font-semibold">Total de Leads</div>
          <div className="text-3xl font-bold text-blue-600">{stats?.total_leads || 0}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
          <div className="text-gray-600 text-sm font-semibold">Novos Leads</div>
          <div className="text-3xl font-bold text-yellow-600">{stats?.novos || 0}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <div className="text-gray-600 text-sm font-semibold">Em Conversa</div>
          <div className="text-3xl font-bold text-blue-600">{stats?.conversando || 0}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
          <div className="text-gray-600 text-sm font-semibold">Fechados</div>
          <div className="text-3xl font-bold text-green-600">{stats?.fechados || 0}</div>
        </div>
      </div>

      {/* Status dos Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Propostas Enviadas</h3>
          <div className="text-3xl font-bold text-purple-600">{stats?.proposta || 0}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Leads Perdidos</h3>
          <div className="text-3xl font-bold text-red-600">{stats?.perdidos || 0}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Valor Total Estimado</h3>
          <div className="text-3xl font-bold text-green-600">
            R$ {(stats?.valor_total || 0).toLocaleString('pt-BR')}
          </div>
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Ações Rápidas</h3>
        <div className="flex gap-4">
          <Link
            to="/leads/novo"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            ➕ Novo Lead
          </Link>
          <Link
            to="/leads"
            className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition"
          >
            📋 Ver Todos os Leads
          </Link>
        </div>
      </div>
    </div>
  );
}
