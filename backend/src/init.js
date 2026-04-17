import { run } from './db.js';

export async function initDatabase() {
  try {
    // Tabela de usuários
    await run(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        senha TEXT NOT NULL,
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabela de leads
    await run(`
      CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT,
        telefone TEXT,
        empresa TEXT,
        status TEXT DEFAULT 'novo',
        valor_estimado REAL DEFAULT 0,
        responsavel_id INTEGER,
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(responsavel_id) REFERENCES usuarios(id)
      )
    `);

    // Tabela de serviços
    await run(`
      CREATE TABLE IF NOT EXISTS servicos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lead_id INTEGER NOT NULL,
        tipo TEXT NOT NULL,
        descricao TEXT,
        FOREIGN KEY(lead_id) REFERENCES leads(id) ON DELETE CASCADE
      )
    `);

    // Tabela de histórico
    await run(`
      CREATE TABLE IF NOT EXISTS historico (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lead_id INTEGER NOT NULL,
        usuario_id INTEGER,
        tipo TEXT NOT NULL,
        descricao TEXT NOT NULL,
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(lead_id) REFERENCES leads(id) ON DELETE CASCADE,
        FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
      )
    `);

    // Tabela de follow-ups
    await run(`
      CREATE TABLE IF NOT EXISTS follow_ups (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lead_id INTEGER NOT NULL,
        usuario_id INTEGER,
        data_proxima_acao DATETIME,
        descricao TEXT,
        concluido BOOLEAN DEFAULT 0,
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(lead_id) REFERENCES leads(id) ON DELETE CASCADE,
        FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
      )
    `);

    console.log('✓ Banco de dados inicializado com sucesso');
  } catch (err) {
    console.error('Erro ao inicializar banco:', err.message);
  }
}
