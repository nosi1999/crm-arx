# 🚀 Guia Rápido de Início - CRM ARX Partners

## ⚡ Comece Agora (3 passos)

### **Opção 1: Windows (Mais Fácil)**

1. Abra a pasta `crm-arx`
2. Clique 2x no arquivo `INICIAR.bat`
3. Aguarde 5 segundos e acesse **http://localhost:3000** no navegador

### **Opção 2: Mac/Linux**

```bash
cd crm-arx
chmod +x iniciar.sh
./iniciar.sh
```

Depois acesse: **http://localhost:3000**

### **Opção 3: Manual (Controle Total)**

**Terminal 1:**
```bash
cd crm-arx/backend
npm start
```

**Terminal 2 (novo terminal):**
```bash
cd crm-arx/frontend
npm run dev
```

Acesse: **http://localhost:3000**

---

## 📝 Primeiro Login

1. Clique em **"Não tem conta? Registre-se"**
2. Preenchah:
   - Nome: `seu nome`
   - Email: `seu@email.com`
   - Senha: `sua-senha`
3. Clique em **"Registrar"**
4. Faça login com suas credenciais

---

## 🌐 Acessar de Outro Computador

Os 3 colaboradores precisam estar **na mesma rede WiFi**:

1. **No computador com o backend rodando:**
   - Abra CMD e digite: `ipconfig`
   - Procure por "IPv4 Address" (exemplo: `192.168.1.100`)

2. **Nos outros computadores:**
   - Abra o navegador e acesse: `http://192.168.1.100:3000`
   - Cada um faz seu próprio login

---

## ✨ Pronto para Usar!

- **Dashboard**: Visão geral dos leads
- **Novo Lead**: Clique em "+ Novo Lead"
- **Detalhes**: Clique em "Ver Detalhes" para abrir um lead
- **Editar**: Clique em "Editar" para modificar informações
- **Histórico**: Veja todas as interações registradas

---

## 🔴 Se Algo Não Funcionar

### Backend não inicia?
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Frontend não abre?
- Verifique se backend está rodando (http://localhost:5000)
- Feche outras abas na porta 3000
- Limpe o cache: Ctrl+Shift+Delete

### Não consigo acessar de outro PC?
- Ambos na mesma WiFi?
- Tente desabilitar firewall temporariamente
- Use o IP certo (não localhost)

---

## 📞 Suas Credenciais

Salve suas informações de login (cada pessoa tem a sua):

| Pessoa | Email | Senha |
|--------|-------|-------|
| [Seu Nome] | seu@email.com | sua-senha |
| [Nome 2] | email2@email.com | senha2 |
| [Nome 3] | email3@email.com | senha3 |

---

## 🎯 O Que Fazer Agora

1. ✅ Todos fazem login
2. ✅ Adicionem alguns leads de teste
3. ✅ Testem editar e adicionar notas
4. ✅ Verifiquem se todos veem os mesmos dados

---

**Desenvolvido para ARX Partners - Sistema 100% Funcional** ✨

Para mais detalhes, veja o arquivo `README.md` na pasta principal.
