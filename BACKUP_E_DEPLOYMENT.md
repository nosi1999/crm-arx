# 🔒 Backup e Deployment - CRM ARX Partners

## 💾 Backup Manual dos Dados

### **Windows**
1. Localize a pasta `crm-arx`
2. Procure pelo arquivo `database.db` em `backend/`
3. Copie este arquivo para um local seguro
4. **Recomendação:** Faça backup toda semana

### **Mac/Linux**
```bash
# Backup manual
cp backend/database.db backup-$(date +%Y-%m-%d).db

# Restaurar backup
cp backup-2026-04-16.db backend/database.db
```

---

## 🌐 Deploy na Internet (Opcional)

Se quiser que a equipe acesse de qualquer lugar (não só local):

### **Opção 1: Usar Servidor Local Sempre Ligado** (Recomendado)
- Deixe um PC sempre ligado rodando o backend
- Os outros acessam via URL do PC

### **Opção 2: Deploy em Nuvem** (Professional)
- Heroku (gratuito/pago)
- Railway (fácil)
- Render (moderno)
- AWS (robusto)

---

## 📱 Acessar do Celular

Tanto no mesmo WiFi quanto de fora (com IP):

```
http://192.168.1.100:3000
```

O CRM é responsivo - funciona perfeitamente em smartphones!

---

## 🔄 Atualizar o CRM

Se receber uma versão nova:

```bash
cd crm-arx

# Atualizar backend
cd backend
git pull  # ou substitua os arquivos
npm install
npm start

# Em outro terminal
cd ../frontend
git pull  # ou substitua os arquivos
npm install
npm run dev
```

---

## 🗂️ Estrutura de Pastas Importante

```
crm-arx/
├── backend/
│   └── database.db ← ARQUIVO IMPORTANTE (seus dados!)
├── frontend/
├── INICIAR.bat
└── database.db.backup (crie uma cópia)
```

**Sempre mantenha backup de `database.db`!**

---

## 📞 Compartilhando com Clientes

Se quiser deixar um cliente acessar também:

1. Crie um novo usuário (Registre com email dele)
2. Compartilhe a URL: `http://seu-ip:3000`
3. Ele faz login com suas credenciais
4. Ele vê apenas os dados compartilhados

---

## ⚙️ Customizações Futuras

### Mudar Cores
- Edite `frontend/tailwind.config.js`
- Procure por `colors` ou `primary`

### Mudar Porta
- Backend: Edite `backend/.env` (PORT=5000)
- Frontend: Edite `frontend/vite.config.js` (port: 3000)

### Adicionar Novos Campos
- Backend: Edite `backend/src/init.js` (tabelas)
- Frontend: Edite páginas relevantes

---

## 🆘 Recuperação de Dados

### **Se o banco for deletado acidentalmente:**

```bash
# O banco será recriado vazio ao próximo npm start
# Para restaurar de backup:
cp backup-seu-arquivo.db backend/database.db
npm start
```

### **Se perder dados (não houver backup):**
Infelizmente não há recuperação. Por isso é importante fazer backups regulares!

---

## 📊 Status da Aplicação

Para verificar se está tudo funcionando:

- Backend: http://localhost:5000/api/health
- Frontend: http://localhost:3000

Se receber respostas, está tudo OK!

---

## 🔐 Senhas e Segurança

### **Não perca suas senhas login!**
```
Salve em local seguro:

Usuário: email@example.com
Senha: sua-senha-aqui
```

Se perder acesso:
- É necessário acessar o banco SQLite diretamente (problema técnico)
- Recomendação: Faça print/PDF das credenciais

### **Mude a JWT_SECRET (Produção)**

No arquivo `backend/.env`:
```
JWT_SECRET=uma-chave-muito-longa-e-aleatoria-para-producao
```

---

## 📈 Monitoramento

Para acompanhar uso/performance:

1. **Quantos leads tem:**
   - Dashboard → "Total de Leads"

2. **Taxa de conversão:**
   - (Fechados / Total) × 100

3. **Valor total:**
   - Dashboard → "Valor Total Estimado"

---

## 🚀 Checklist Semanal

- [ ] Verifique se backend está rodando
- [ ] Faça backup do `database.db`
- [ ] Verifique se novos leads aparecem
- [ ] Teste acesso de todos os 3 usuários
- [ ] Adicione notas regularmente

---

## 📝 Logs

Se algo der errado, verifique os logs no terminal:

```
Backend: Veja mensagens em vermelho/amarelo no terminal 1
Frontend: Veja erros no console (F12 → Console)
```

---

**Sistema robusto em produção!** ✨

Tudo está pronto. Basta manter os backups em dia!
