# Sistema de Rifas Digital

## Visão Geral
Sistema completo de rifas digitais desenvolvido em Google Apps Script com interface moderna e responsiva.

## Características Principais
- **Backend**: Google Apps Script + Google Sheets + Google Drive
- **Frontend**: HTML/CSS/JS responsivo servido pelo Apps Script
- **Autenticação**: Sistema de login para painel administrativo
- **Versionamento**: Controle via GitHub e deploy com clasp

## Funcionalidades

### Para Usuários
- Visualização de sorteios disponíveis
- Seleção visual de números
- Cadastro de dados do comprador
- Upload de comprovante de pagamento PIX
- Acompanhamento do status da compra

### Para Administradores
- Painel de controle completo
- Gestão de sorteios, prêmios, departamentos
- Aprovação/rejeição de pagamentos
- Relatórios e estatísticas
- Configuração de percentuais

## Estrutura do Projeto

### Backend (Google Apps Script)
- `Code.gs` - Funções principais e roteamento
- `SorteioService.gs` - Lógica de sorteios
- `PagamentoService.gs` - Gestão de pagamentos
- `AdminService.gs` - Funcionalidades administrativas
- `Utils.gs` - Utilitários e helpers

### Frontend
- `Index.html` - Página principal
- `Admin.html` - Painel administrativo
- `Styles.html` - Estilos CSS
- `Scripts.html` - JavaScript do frontend

### Configuração
- `.clasp.json` - Configuração do clasp
- `appsscript.json` - Manifesto do Apps Script

## Deploy e Configuração

### Pré-requisitos
- Node.js instalado
- Google Apps Script CLI (clasp)
- Conta Google com acesso ao Apps Script

### Instalação
```bash
# Clone o repositório
git clone [seu-repositorio]
cd sistema-rifas

# Instale o clasp globalmente
npm install -g @google/clasp

# Faça login no Google
clasp login

# Crie um novo projeto Apps Script
clasp create --type webapp --title "Sistema de Rifas"

# Faça o deploy
clasp push
clasp deploy
```

### Configuração Inicial
1. Acesse o Google Apps Script
2. Configure as permissões necessárias
3. Crie uma planilha Google Sheets
4. Configure as abas necessárias
5. Atualize as constantes no código

## Uso do Sistema

### Primeira Configuração
1. Execute a função `inicializarSistema()` no Apps Script
2. Configure o primeiro usuário administrador
3. Crie departamentos, revendedores e prêmios
4. Cadastre o primeiro sorteio

### Operação Diária
1. Usuários acessam via URL do webapp
2. Selecionam números e fazem pagamentos
3. Administradores aprovam pagamentos
4. Sistema atualiza status automaticamente

## Segurança
- Autenticação obrigatória para área administrativa
- Validação de dados em frontend e backend
- Tratamento robusto de erros
- Logs de auditoria

## Suporte
Para dúvidas e suporte, consulte a documentação completa ou abra uma issue no GitHub.