import { run, all, get } from './db.js';

export async function calcularScore(leadId) {
  try {
    const lead = await get(`
      SELECT l.*,
             COUNT(h.id) as total_interacoes,
             JULIANDAY('now') - JULIANDAY(l.criado_em) as dias_desde_criacao
      FROM leads l
      LEFT JOIN historico h ON l.id = h.lead_id
      WHERE l.id = ?
      GROUP BY l.id
    `, [leadId]);

    if (!lead) return 0;

    let score = 0;

    // 1. Recência (20 pontos)
    const diasDesdeContato = lead.dias_desde_criacao || 0;
    if (diasDesdeContato < 14) {
      score += 20;
    } else if (diasDesdeContato < 30) {
      score += 15;
    } else if (diasDesdeContato < 60) {
      score += 10;
    } else {
      score += 5;
    }

    // 2. Frequência de Interações (30 pontos)
    const totalInteracoes = lead.total_interacoes || 0;
    if (totalInteracoes >= 5) {
      score += 30;
    } else if (totalInteracoes >= 3) {
      score += 20;
    } else if (totalInteracoes >= 1) {
      score += 10;
    }

    // 3. Status do Lead (25 pontos)
    switch (lead.status) {
      case 'fechado':
        score += 100; // Já fechou, score máximo
        break;
      case 'proposta':
        score += 25;
        break;
      case 'conversando':
        score += 15;
        break;
      case 'novo':
        score += 5;
        break;
      case 'perdido':
        score -= 25;
        break;
    }

    // 4. Valor Estimado (15 pontos)
    if (lead.valor_estimado) {
      if (lead.valor_estimado >= 5000) {
        score += 15;
      } else if (lead.valor_estimado >= 2000) {
        score += 10;
      } else if (lead.valor_estimado >= 500) {
        score += 5;
      }
    }

    // 5. Qualidade do Email/Telefone (10 pontos)
    if (lead.email && lead.telefone) {
      score += 10;
    } else if (lead.email || lead.telefone) {
      score += 5;
    }

    // Garantir que score fica entre 0 e 100
    return Math.max(0, Math.min(100, Math.round(score)));
  } catch (err) {
    console.error('Erro ao calcular score:', err);
    return 0;
  }
}

export function obterCorScore(score) {
  if (score >= 80) return 'bg-green-100 text-green-800 border-green-300';
  if (score >= 60) return 'bg-blue-100 text-blue-800 border-blue-300';
  if (score >= 40) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
  if (score >= 20) return 'bg-orange-100 text-orange-800 border-orange-300';
  return 'bg-red-100 text-red-800 border-red-300';
}

export function obterEmojiScore(score) {
  if (score >= 80) return '🔥';
  if (score >= 60) return '⭐';
  if (score >= 40) return '📈';
  if (score >= 20) return '⏳';
  return '❌';
}

export function obterTextoscore(score) {
  if (score >= 80) return 'Quente - Pronto para fechar!';
  if (score >= 60) return 'Promissor - Continuar negociando';
  if (score >= 40) return 'Em progresso - Qualificar mais';
  if (score >= 20) return 'Frio - Precisa de ação';
  return 'Perdido - Considerar arquivar';
}
