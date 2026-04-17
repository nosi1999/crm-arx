# 🚀 RAILWAY: Resumo Rápido (5 Passos)

## **Seu Código Já Está Pronto!**

Apenas siga estes 5 passos e seu CRM estará na internet:

---

## **1️⃣ GitHub (3 minutos)**

```bash
# Se não tem GitHub:
# - Vá para https://github.com
# - Clique "Sign up"
# - Crie conta

# Se tem, faça isso na pasta crm-arx:
git init
git add .
git commit -m "CRM ARX"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/crm-arx.git
git push -u origin main
```

Substitua `SEU_USUARIO` pelo seu usuário GitHub!

---

## **2️⃣ Railway (2 minutos)**

Acesse: https://railway.app
- Clique "Sign Up"
- Autorize com GitHub
- Selecione seu repositório `crm-arx`

---

## **3️⃣ Deploy Backend (2 minutos)**

No Railway:
1. "**New Project**"
2. "**GitHub Repo**" → `crm-arx`
3. Selecione pasta `backend`
4. Railway faz tudo! ✅

**Você receberá URL como:**
```
https://crm-arx-backend-prod.railway.app
```

**Copie esta URL!**

---

## **4️⃣ Deploy Frontend (2 minutos)**

No Railway:
1. "**New Project**"
2. "**GitHub Repo**" → `crm-arx`
3. Selecione pasta `frontend`
4. Vá em "**Variables**"
5. Adicione:

```
VITE_API_URL = https://crm-arx-backend-prod.railway.app
```

(Cole a URL que copiou do backend!)

6. Railway faz deploy! ✅

**Você receberá URL como:**
```
https://crm-arx-frontend-prod.railway.app
```

---

## **5️⃣ Testar e Compartilhar (1 minuto)**

Abra no navegador:
```
https://crm-arx-frontend-prod.railway.app
```

Você deve ver tela de login! 🎉

Registre um usuário e teste.

Depois compartilhe este link com seus 3 colaboradores:
```
Link do CRM: https://crm-arx-frontend-prod.railway.app
Cada um registra sua conta própria
Pronto! Todos acessam de qualquer lugar!
```

---

## **✅ Feito!**

Seu CRM está **ONLINE** e **FUNCIONAL** para qualquer pessoa acessar de qualquer lugar! 🌍

---

**Tempo total: ~10 minutos**

Se der erro em algum passo, leia o `GUIA_RAILWAY.md` completo ou me avisa!
