import express from 'express';
import { get, all, run } from '../db.js';
import { verificarToken } from './auth.js';
import { calcularScore } from '../services/scoringAI.js';

const router = express.Router();

// Listar todos os leads
router.get('/', verificarToken, async (req, res) => {
  try {
    const leads = await all(`
      SELECT
        l.*,
        u.nome as responsavel_nome,
        COUNT(DISTINCT h.id) as total_historico
      FROM leads l
      LEFT JOIN usuarios u ON l.responsavel_id = u.id
      LEFT JOIN historico h ON l.id = h.lead_id
      GROUP BY l.id
      ORDER BY l.criado_em DESC
    `);

    res.json(leads);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Obter lead específico com histórico
router.get('/:id', verificarToken, async (req, res) => {
  try {
    const lead = await get(`
      SELECT l.*, u.nome as responsavel_nome
      FROM leads l
      LEFT JOIN usuarios u ON l.responsavel_id = u.id
      WHERE l.id = ?
    `, [req.params.id]);

    if (!lead) return res.status(404).json({ erro: 'Lead não encontrado' });

    const historico = await all(`
      SELECT h.*, u.nome as usuario_nome
      FROM historico h
      LEFT JOIN usuarios u ON h.usuario_id = u.id
      WHERE h.lead_id = ?
      ORDER BY h.criado_em DESC
    `, [req.params.id]);

    const servicos = await all('SELECT * FROM servicos WHERE lead_id = ?', [req.params.id]);

    res.json({ ...lead, historico, servicos });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Criar novo lead
router.post('/', verificarToken, async (req, res) => {
  try {
    const { nome, email, telefone, empresa, status, valor_estimado, servicos } = req.body;

    if (!nome) return res.status(400).json({ erro: 'Nome é obrigatório' });

    const result = await new Promise((resolve, reject) => {
      const stmt = 'INSERT INTO leads (nome, email, telefone, empresa, status, valor_estimado, responsavel_id) VALUES (?, ?, ?, ?, ?, ?, ?)';
      const params = [nome, email || null, telefone || null, empresa || null, status || 'novo', valor_estimado || 0, req.usuarioId];

      const db = require('../db.js').db;
      db.run(stmt, params, function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      });
    });

    // Adicionar serviços
    if (servicos && servicos.length > 0) {
      for (const servico of servicos) {
        await run('INSERT INTO servicos (lead_id, tipo, descricao) VALUES (?, ?, ?)',
          [result, servico.tipo, servico.descricao || null]);
      }
    }

    // Adicionar ao histórico
    await run('INSERT INTO historico (lead_id, usuario_id, tipo, descricao) VALUES (?, ?, ?, ?)',
      [result, req.usuarioId, 'criacao', `Lead criado por ${req.usuarioNome}`]);

    res.json({ id: result, mensagem: 'Lead criado com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Atualizar lead
router.put('/:id', verificarToken, async (req, res) => {
  try {
    const { nome, email, telefone, empresa, status, valor_estimado, responsavel_id } = req.body;

    await run(`
      UPDATE leads
      SET nome = ?, email = ?, telefone = ?, empresa = ?, status = ?, valor_estimado = ?, responsavel_id = ?, atualizado_em = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [nome, email, telefone, empresa, status, valor_estimado, responsavel_id, req.params.id]);

    // Adicionar ao histórico
    await run('INSERT INTO historico (lead_id, usuario_id, tipo, descricao) VALUES (?, ?, ?, ?)',
      [req.params.id, req.usuarioId, 'atualizacao', `Lead atualizado para status: ${status}`]);

    res.json({ mensagem: 'Lead atualizado com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Adicionar nota ao histórico
router.post('/:id/notas', verificarToken, async (req, res) => {
  try {
    const { descricao, tipo } = req.body;

    if (!descricao) return res.status(400).json({ erro: 'Descrição é obrigatória' });

    await run('INSERT INTO historico (lead_id, usuario_id, tipo, descricao) VALUES (?, ?, ?, ?)',
      [req.params.id, req.usuarioId, tipo || 'nota', descricao]);

    res.json({ mensagem: 'Nota adicionada com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Obter dashboard
router.get('/dashboard/stats', verificarToken, async (req, res) => {
  try {
    const stats = await get(`
      SELECT
        COUNT(*) as total_leads,
        SUM(CASE WHEN status = 'novo' THEN 1 ELSE 0 END) as novos,
        SUM(CASE WHEN status = 'conversando' THEN 1 ELSE 0 END) as conversando,
        SUM(CASE WHEN status = 'proposta' THEN 1 ELSE 0 END) as proposta,
        SUM(CASE WHEN status = 'fechado' THEN 1 ELSE 0 END) as fechados,
        SUM(CASE WHEN status = 'perdido' THEN 1 ELSE 0 END) as perdidos,
        COALESCE(SUM(valor_estimado), 0) as valor_total
      FROM leads
    `);

    res.json(stats);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Obter score de um lead
router.get('/:id/score', verificarToken, async (req, res) => {
  try {
    const score = await calcularScore(req.params.id);
    res.json({ score });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

export default router;
