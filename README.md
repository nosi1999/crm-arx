# CRM ARX Partners

Sistema de gerenciamento de relacionamento com clientes (CRM) desenvolvido para a ARX Partners. Uma solução completa para gerenciar leads, rastrear interações e acompanhar o pipeline de vendas.

## 🚀 Funcionalidades

✅ **Dashboard** - Visão geral de todos os leads e estatísticas
✅ **Gerenciamento de Leads** - Criar, editar e visualizar leads
✅ **Histórico Completo** - Rastrear todas as interações com cada lead
✅ **Status do Pipeline** - Acompanhar leads em diferentes estágios
✅ **Autenticação Segura** - Login protegido para cada usuário
✅ **Acesso Remoto** - Use de qualquer computador via navegador
✅ **Dados em Tempo Real** - Todos veem mudanças instantaneamente

## 📋 Requisitos

- Node.js 16+ instalado
- npm ou yarn
- Dois terminais abertos

## 🔧 Instalação

### 1. Clonar/Baixar o Projeto

```bash
cd crm-arx
```

### 2. Instalar Backend

```bash
cd backend
npm install
```

### 3. Instalar Frontend

Abra outro terminal:

```bash
cd frontend
npm install
```

## 🏃 Como Rodar

### Terminal 1 - Backend

```bash
cd backend
npm start
```

Você verá:
```
✓ Banco de dados conectado
✓ Banco de dados inicializado com sucesso
🚀 Servidor rodando em http://localhost:5000
```

### Terminal 2 - Frontend

```bash
cd frontend
npm run dev
```

Você verá:
```
➜  Local:   http://localhost:3000/
```

## 🎯 Primeiro Uso

1. Acesse http://localhost:3000 no navegador
2. Clique em "Não tem conta? Registre-se"
3. Preencha as informações (nome, email, senha)
4. Faça login com suas credenciais
5. Comece a adicionar leads!

## 👥 Acessar de Outros Computadores

Todos os 3 colaboradores podem acessar o sistema:

1. Descubra o IP do computador que está rodando o backend:
   - **Windows**: Abra CMD e digite `ipconfig` (procure por "IPv4 Address")
   - **Mac/Linux**: Abra terminal e digite `ifconfig` ou `hostname -I`

2. Nos outros computadores, acesse: `http://[IP_DO_SEU_COMPUTADOR]:3000`
   - Exemplo: `http://192.168.1.100:3000`

3. Cada pessoa faz seu próprio login com suas credenciais

## 📊 Usando o CRM

### Dashboard
- Visualize estatísticas de todos os leads
- Veja leads por status (novo, conversando, proposta, fechado, perdido)
- Monitore o valor total estimado

### Leads
- Clique em "Novo Lead" para adicionar um cliente
- Preencha: nome, email, telefone, empresa, serviço interessado
- Veja todos os leads em tabela com filtros por status
- Clique em "Ver Detalhes" para abrir um lead

### Detalhe do Lead
- Veja todas as informações do lead
- Edite dados a qualquer momento
- Adicione notas e comentários
- Veja histórico de todas as interações
- Atualize o status conforme o lead avança no pipeline

## 🔐 Segurança

- Cada usuário tem seu próprio login
- As senhas são criptografadas
- Tokens de autenticação expiram em 7 dias

## 🐛 Troubleshooting

### Backend não inicia
- Certifique-se que a porta 5000 está disponível
- Tente: `npm install` novamente
- Se ainda não funcionar, delete `node_modules` e `package-lock.json`, e instale novamente

### Frontend não carrega
- Certifique-se que a porta 3000 está disponível
- Verifique se o backend está rodando
- Tente limpar cache do navegador (Ctrl+Shift+Delete)

### Não consigo acessar de outro PC
- Verifique se ambos os PCs estão na mesma rede WiFi
- Tente usar o IP em vez de localhost
- Desabilite firewall temporariamente para testar

## 📧 Suporte

Se encontrar problemas, verifique:
1. Se o backend está rodando (porta 5000)
2. Se o frontend está rodando (porta 3000)
3. Se tem Node.js instalado: `node --version`

## 🚀 Próximas Features

Futuras melhorias podem incluir:
- Agentes de follow-up automático via WhatsApp
- Integração com calendário
- Relatórios avançados em PDF
- Sistema de tarefas/lembretes
- Importação de leads por CSV

---

**Desenvolvido com ❤️ para ARX Partners**

Versão 1.0.0
