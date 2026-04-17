import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../api';

export default function Reports() {
  const [leads, setLeads] = useState([]);
  const [period, setPeriod] = useState('month');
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

  const gerarPDF = () => {
    const conteudo = `
    ╔════════════════════════════════════════════════╗
    ║        RELATÓRIO CRM ARX PARTNERS              ║
    ║        Período: ${period === 'day' ? 'Hoje' : period === 'week' ? 'Esta Semana' : 'Este Mês'}                    ║
    ║        Data: ${new Date().toLocaleDateString('pt-BR')}            ║
    ╚════════════════════════════════════════════════╝

    📊 ESTATÍSTICAS GERAIS
    ─────────────────────────────────────────────────
    Total de Leads:              ${leads.length}
    Novos Leads:                 ${leads.filter(l => l.status === 'novo').length}
    Em Conversa:                 ${leads.filter(l => l.status === 'conversando').length}
    Propostas:                   ${leads.filter(l => l.status === 'proposta').length}
    Fechados:                    ${leads.filter(l => l.status === 'fechado').length}
    Perdidos:                    ${leads.filter(l => l.status === 'perdido').length}

    💰 ANÁLISE FINANCEIRA
    ─────────────────────────────────────────────────
    Valor Total Estimado:        R$ ${leads.reduce((sum, l) => sum + (l.valor_estimado || 0), 0).toLocaleString('pt-BR')}
    Valor de Fechados:           R$ ${leads.filter(l => l.status === 'fechado').reduce((sum, l) => sum + (l.valor_estimado || 0), 0).toLocaleString('pt-BR')}
    Taxa de Conversão:           ${leads.length ? Math.round((leads.filter(l => l.status === 'fechado').length / leads.length) * 100) : 0}%

    📋 LISTA DE LEADS
    ─────────────────────────────────────────────────
    ${leads.map((lead, i) => `
    ${i + 1}. ${lead.nome}
       Empresa: ${lead.empresa || 'N/A'}
       Email: ${lead.email || 'N/A'}
       Status: ${lead.status}
       Valor: R$ ${(lead.valor_estimado || 0).toLocaleString('pt-BR')}
    `).join('')}

    ─────────────────────────────────────────────────
    Relatório gerado automaticamente pelo CRM ARX Partners
    `;

    const element = document.createElement('a');
    const file = new Blob([conteudo], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `relatorio-crm-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (loading) return <div className="p-8 text-center">Carregando relatórios...</div>;

  const stats = {
    total: leads.length,
    novos: leads.filter(l => l.status === 'novo').length,
    conversando: leads.filter(l => l.status === 'conversando').length,
    proposta: leads.filter(l => l.status === 'proposta').length,
    fechados: leads.filter(l => l.status === 'fechado').length,
    perdidos: leads.filter(l => l.status === 'perdido').length,
    valorTotal: leads.reduce((sum, l) => sum + (l.valor_estimado || 0), 0),
    taxaConversao: leads.length ? Math.round((leads.filter(l => l.status === 'fechado').length / leads.length) * 100) : 0,
  };

  const chartData = [
    { name: 'Novo', value: stats.novos },
    { name: 'Conversando', value: stats.conversando },
    { name: 'Proposta', value: stats.proposta },
    { name: 'Fechado', value: stats.fechados },
    { name: 'Perdido', value: stats.perdidos },
  ];

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-50 min-h-screen">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Relatórios & Analytics</h1>
          <p className="text-gray-600">Análise completa do seu pipeline de vendas</p>
        </div>
        <button
          onClick={gerarPDF}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-semibold"
        >
          📥 Baixar Relatório
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Filtros</h3>
        <div className="flex gap-4">
          {[
            { value: 'day', label: '📅 Hoje' },
            { value: 'week', label: '📆 Esta Semana' },
            { value: 'month', label: '📊 Este Mês' },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setPeriod(opt.value)}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                period === opt.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-4">
          <h4 className="text-gray-600 text-sm font-semibold">Total</h4>
          <div className="text-3xl font-bold text-blue-600 mt-2">{stats.total}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h4 className="text-gray-600 text-sm font-semibold">Novos</h4>
          <div className="text-3xl font-bold text-yellow-600 mt-2">{stats.novos}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h4 className="text-gray-600 text-sm font-semibold">Conversando</h4>
          <div className="text-3xl font-bold text-blue-600 mt-2">{stats.conversando}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h4 className="text-gray-600 text-sm font-semibold">Propostas</h4>
          <div className="text-3xl font-bold text-purple-600 mt-2">{stats.proposta}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h4 className="text-gray-600 text-sm font-semibold">Fechados</h4>
          <div className="text-3xl font-bold text-green-600 mt-2">{stats.fechados}</div>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h4 className="text-gray-600 text-sm font-semibold">Perdidos</h4>
          <div className="text-3xl font-bold text-red-600 mt-2">{stats.perdidos}</div>
        </div>
      </div>

      {/* Gráfico */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribuição de Leads</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#60a5fa" name="Quantidade" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Análise */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Análise Financeira</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-gray-600">Valor Total Estimado:</span>
              <span className="font-bold text-gray-800">
                R$ {stats.valorTotal.toLocaleString('pt-BR')}
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-gray-600">Valor em Propostas:</span>
              <span className="font-bold text-purple-600">
                R$ {leads.filter(l => l.status === 'proposta').reduce((sum, l) => sum + (l.valor_estimado || 0), 0).toLocaleString('pt-BR')}
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-gray-600">Valor Fechado:</span>
              <span className="font-bold text-green-600">
                R$ {leads.filter(l => l.status === 'fechado').reduce((sum, l) => sum + (l.valor_estimado || 0), 0).toLocaleString('pt-BR')}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Indicadores de Performance</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Taxa de Conversão</span>
                <span className="font-bold text-gray-800">{stats.taxaConversao}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-green-500 h-3 rounded-full"
                  style={{ width: `${stats.taxaConversao}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Leads em Negociação</span>
                <span className="font-bold text-gray-800">
                  {Math.round(((stats.conversando + stats.proposta) / stats.total * 100) || 0)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-500 h-3 rounded-full"
                  style={{ width: `${((stats.conversando + stats.proposta) / stats.total * 100) || 0}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Taxa de Perda</span>
                <span className="font-bold text-gray-800">
                  {Math.round((stats.perdidos / stats.total * 100) || 0)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-red-500 h-3 rounded-full"
                  style={{ width: `${(stats.perdidos / stats.total * 100) || 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
