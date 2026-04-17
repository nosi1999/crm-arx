import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function NovoLead() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    empresa: '',
    status: 'novo',
    valor_estimado: 0,
    servicos: [],
  });
  const [loading, setLoading] = useState(false);

  const tiposServicos = [
    'Tráfego Pago',
    'WhatsApp Automation',
    'E-commerce',
    'Email Marketing',
    'Automação & Integrações',
    'Analytics & Data',
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nome.trim()) {
      alert('Nome é obrigatório!');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/leads', formData);
      alert('Lead criado com sucesso!');
      navigate(`/leads/${response.data.id}`);
    } catch (err) {
      alert('Erro ao criar lead: ' + err.response?.data?.erro);
    } finally {
      setLoading(false);
    }
  };

  const toggleServico = (servico) => {
    const index = formData.servicos.findIndex((s) => s.tipo === servico);
    const novoServicos = [...formData.servicos];
    if (index > -1) {
      novoServicos.splice(index, 1);
    } else {
      novoServicos.push({ tipo: servico, descricao: '' });
    }
    setFormData({ ...formData, servicos: novoServicos });
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Criar Novo Lead</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-8 space-y-6">
        {/* Informações Básicas */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Nome *</label>
          <input
            type="text"
            required
            value={formData.nome}
            onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            placeholder="Nome da pessoa ou empresa"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Telefone</label>
            <input
              type="tel"
              value={formData.telefone}
              onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="(11) 99999-9999"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Empresa</label>
          <input
            type="text"
            value={formData.empresa}
            onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            placeholder="Nome da empresa"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option value="novo">Novo</option>
              <option value="conversando">Conversando</option>
              <option value="proposta">Proposta</option>
              <option value="fechado">Fechado</option>
              <option value="perdido">Perdido</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Valor Estimado (R$)</label>
            <input
              type="number"
              value={formData.valor_estimado}
              onChange={(e) => setFormData({ ...formData, valor_estimado: parseFloat(e.target.value) || 0 })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="0"
            />
          </div>
        </div>

        {/* Serviços */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3">Serviços Interessados</label>
          <div className="space-y-2">
            {tiposServicos.map((servico) => (
              <label key={servico} className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.servicos.some((s) => s.tipo === servico)}
                  onChange={() => toggleServico(servico)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span className="ml-3 text-gray-700">{servico}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Botões */}
        <div className="flex gap-4 pt-6">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? 'Criando...' : 'Criar Lead'}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400 transition"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
