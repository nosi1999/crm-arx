import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import api from '../api';

const COLORS = {
  novo: '#fbbf24',
  conversando: '#60a5fa',
  proposta: '#c084fc',
  fechado: '#34d399',
  perdido: '#f87171',
};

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

  // Dados para gráfico de pizza
  const pieData = [
    { name: 'Novo', value: stats?.novos || 0, fill: COLORS.novo },
    { name: 'Conversando', value: stats?.conversando || 0, fill: COLORS.conversando },
    { name: 'Proposta', value: stats?.proposta || 0, fill: COLORS.proposta },
    { name: 'Fechado', value: stats?.fechados || 0, fill: COLORS.fechado },
    { name: 'Perdido', value: stats?.perdidos || 0, fill: COLORS.perdido },
  ].filter(item => item.value > 0);

  // Dados para gráfico de barras
  const barData = [
    { name: 'Novo', value: stats?.novos || 0 },
    { name: 'Conversando', value: stats?.conversando || 0 },
    { name: 'Proposta', value: stats?.proposta || 0 },
    { name: 'Fechado', value: stats?.fechados || 0 },
    { name: 'Perdido', value: stats?.perdidos || 0 },
  ];

  const taxaConversao = stats?.total_leads ?
    Math.round((stats?.fechados / stats?.total_leads) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Bem-vindo, {usuario.nome}! 👋</h1>
        <p className="text-gray-600">Dashboard do CRM ARX Partners</p>
      </div>

      {/* KPIs Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500 hover:shadow-lg transition">
          <div className="text-gray-600 text-sm font-semibold">Total de Leads</div>
          <div className="text-4xl font-bold text-blue-600 mt-2">{stats?.total_leads || 0}</div>
          <div className="text-xs text-gray-500 mt-2">Todos os leads</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500 hover:shadow-lg transition">
          <div className="text-gray-600 text-sm font-semibold">Novos</div>
          <div className="text-4xl font-bold text-yellow-600 mt-2">{stats?.novos || 0}</div>
          <div className="text-xs text-yellow-600 mt-2">Essa semana</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-400 hover:shadow-lg transition">
          <div className="text-gray-600 text-sm font-semibold">Em Conversa</div>
          <div className="text-4xl font-bold text-blue-600 mt-2">{stats?.conversando || 0}</div>
          <div className="text-xs text-blue-600 mt-2">Negociando</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500 hover:shadow-lg transition">
          <div className="text-gray-600 text-sm font-semibold">Propostas</div>
          <div className="text-4xl font-bold text-purple-600 mt-2">{stats?.proposta || 0}</div>
          <div className="text-xs text-purple-600 mt-2">Aguardando resposta</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500 hover:shadow-lg transition">
          <div className="text-gray-600 text-sm font-semibold">Fechados</div>
          <div className="text-4xl font-bold text-green-600 mt-2">{stats?.fechados || 0}</div>
          <div className="text-xs text-green-600 mt-2">Vendas confirmadas</div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Gráfico de Pizza */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribuição por Status</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-400">
              Nenhum lead para exibir
            </div>
          )}
        </div>

        {/* Gráfico de Barras */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Leads por Estágio</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#60a5fa" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Métricas Adicionais */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-600 text-sm font-semibold">Taxa de Conversão</h3>
              <div className="text-3xl font-bold text-green-600 mt-2">{taxaConversao}%</div>
            </div>
            <div className="text-4xl">📊</div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
            <div
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ width: `${taxaConversao}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-600 text-sm font-semibold">Valor Total Estimado</h3>
              <div className="text-3xl font-bold text-blue-600 mt-2">
                R$ {(stats?.valor_total || 0).toLocaleString('pt-BR')}
              </div>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-600 text-sm font-semibold">Leads Perdidos</h3>
              <div className="text-3xl font-bold text-red-600 mt-2">{stats?.perdidos || 0}</div>
            </div>
            <div className="text-4xl">❌</div>
          </div>
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link
            to="/leads/novo"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium text-center"
          >
            ➕ Novo Lead
          </Link>
          <Link
            to="/leads"
            className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition font-medium text-center"
          >
            📋 Ver Todos
          </Link>
          <Link
            to="/kanban"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition font-medium text-center"
          >
            📊 Kanban
          </Link>
          <Link
            to="/reports"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-medium text-center"
          >
            📈 Relatórios
          </Link>
        </div>
      </div>
    </div>
  );
}
