# 🚀 Guia Completo: Deploy no Railway

## **O Que é o Railway?**

Railway é um serviço que roda sua aplicação na internet e gera uma URL pública que qualquer pessoa pode acessar de qualquer lugar do mundo.

---

## **PASSO 1: Criar Conta no Railway**

1. Acesse: **https://railway.app**
2. Clique em "**Sign Up**"
3. Escolha: **GitHub**, **Google**, ou **Email**
4. Complete o cadastro

---

## **PASSO 2: Preparar Código Local**

Os arquivos já foram atualizados! Mas vamos confirmar:

**Verifique se existem:**
- ✅ `backend/.env`
- ✅ `backend/.env.production`
- ✅ `backend/Procfile`
- ✅ `frontend/.env.production`
- ✅ `frontend/Procfile`

Se não existem, rode:
```bash
cd crm-arx
npm install
```

---

## **PASSO 3: Criar Repositório GitHub**

O Railway prefere GitHub para deploy automático.

### **A. Se não tem GitHub:**
1. Acesse: https://github.com/signup
2. Crie conta
3. Criar novo repositório chamado `crm-arx`

### **B. Fazer Upload do Código:**

```bash
# Dentro da pasta crm-arx
git init
git add .
git commit -m "Initial commit - CRM ARX"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/crm-arx.git
git push -u origin main
```

(Substitua `SEU_USUARIO` pelo seu usuário GitHub)

---

## **PASSO 4: Deploy no Railway**

### **Opção A: Deploy Backend**

1. No painel do Railway, clique **"New Project"**
2. Selecione **"GitHub Repo"**
3. Autorize o Railway
4. Selecione seu repositório `crm-arx`
5. Selecione a pasta: **`backend`** (ou root se apenas backend)
6. Railway faz deploy automático!

**Resultado:** Você recebe uma URL como:
```
https://crm-arx-backend-prod.railway.app
```

### **Opção B: Deploy Frontend**

1. Novo projeto no Railway
2. GitHub Repo → `crm-arx`
3. Selecione pasta **`frontend`**
4. Configure variável de ambiente:
   - Nome: `VITE_API_URL`
   - Valor: `https://crm-arx-backend-prod.railway.app`

**Resultado:** Você recebe URL como:
```
https://crm-arx-frontend-prod.railway.app
```

---

## **PASSO 5: Configurar Variáveis de Ambiente**

### **No Backend (Railway Dashboard):**

1. Clique no projeto do backend
2. Vá a **"Variables"**
3. Adicione:

| Variável | Valor |
|---|---|
| `NODE_ENV` | `production` |
| `JWT_SECRET` | `uma-chave-mega-secreta-aleatoria-123456789` |
| `PORT` | `3001` (Railway preencherá) |

### **No Frontend (Railway Dashboard):**

1. Clique no projeto do frontend
2. Vá a **"Variables"**
3. Adicione:

| Variável | Valor |
|---|---|
| `VITE_API_URL` | `https://crm-arx-backend-prod.railway.app` |
| `VITE_BUILD` | `true` |

---

## **PASSO 6: Aguardar Deploy**

Railway faz deploy automático. Pode levar 2-5 minutos.

Vá em **"Deployments"** e observe o progresso.

Se der erro, clique no log e veja o erro detalhado.

---

## **PASSO 7: Testar Acesso**

Abra no navegador:
```
https://crm-arx-frontend-prod.railway.app
```

Você deve ver a tela de login!

**Registre um usuário e teste.**

---

## **PASSO 8: Compartilhar com Colaboradores**

Envie para seus 3 colaboradores:

```
Acesse o CRM aqui:
https://crm-arx-frontend-prod.railway.app

Cada um registra sua conta com:
- Nome completo
- Email próprio
- Uma senha

Depois faz login e pronto!
Todos veem os mesmos leads em tempo real.
```

---

## **🎯 Fluxo Completo:**

```
GitHub (seu código)
    ↓
Railway (build e deploy)
    ↓
Backend: https://... (API)
    ↓
Frontend: https://... (Interface)
    ↓
Você + Colaborador 2 + Colaborador 3 acessam!
```

---

## **✅ Checklist Final**

- [ ] Conta GitHub criada
- [ ] Código enviado para GitHub
- [ ] Backend em produção no Railway
- [ ] Frontend em produção no Railway
- [ ] Variáveis de ambiente configuradas
- [ ] Frontend aponta para URL do Backend
- [ ] Você consegue fazer login
- [ ] Compartilhou com os 3 colaboradores

---

## **❌ Se Algo der Errado**

### **"420 Bad Request"**
- Verifique a URL do backend nas variáveis do frontend

### **"Erro de conexão com API"**
- Confirme que `VITE_API_URL` está correto
- Faça rebuild do frontend

### **"Banco de dados não persiste"**
- SQLite persiste dados no Railway automaticamente
- Mas se precisar de backup: desça os dados via SSH

### **"Deploy não funciona"**
- Veja os logs: **Deployments → Últimos logs**
- Procure por erros em vermelho

---

## **🔄 Atualizar Código (Depois)**

Se quiser fazer mudanças depois:

```bash
# Local
git add .
git commit -m "Atualização"
git push origin main

# Railway faz deploy automático!
```

---

## **💰 Custos**

- **Railway:** Gratuito até $5/mês de uso
- Para sua aplicação com 3 usuários: **Gratuito!**

---

## **🎊 Pronto!**

Seu CRM está pronto para ser acessado de qualquer lugar do mundo por qualquer pessoa! 🌍

---

**Dúvidas? Envie print dos erros e ajudo!**
