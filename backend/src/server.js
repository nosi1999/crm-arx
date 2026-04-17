import express from 'express';
import cors from 'cors';
import { initDatabase } from './init.js';
import authRoutes from './routes/auth.js';
import leadsRoutes from './routes/leads.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Inicializar banco de dados
await initDatabase();

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadsRoutes);

// Rota de health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📍 CORS habilitado - Backend pronto!\n`);
});
