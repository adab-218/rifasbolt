# Manual do Usuário - Sistema de Rifas Digital

## Sumário
1. [Introdução](#introdução)
2. [Acesso ao Sistema](#acesso-ao-sistema)
3. [Para Usuários - Como Participar](#para-usuários---como-participar)
4. [Para Administradores - Painel de Controle](#para-administradores---painel-de-controle)
5. [Configuração Inicial](#configuração-inicial)
6. [Solução de Problemas](#solução-de-problemas)
7. [Perguntas Frequentes](#perguntas-frequentes)

---

## Introdução

O Sistema de Rifas Digital é uma plataforma completa para gerenciar sorteios online de forma segura e profissional. O sistema permite que usuários comprem números de rifas via PIX e que administradores gerenciem todo o processo de forma centralizada.

### Principais Funcionalidades
- ✅ Compra de números online com seleção visual
- ✅ Pagamento via PIX com upload de comprovante
- ✅ Painel administrativo completo
- ✅ Gestão de sorteios, prêmios e revendedores
- ✅ Confirmação automática de pagamentos
- ✅ Relatórios e estatísticas em tempo real

---

## Acesso ao Sistema

### URL do Sistema
O sistema é acessado através da URL fornecida pelo Google Apps Script após o deploy:
```
https://script.google.com/macros/s/[SEU_SCRIPT_ID]/exec
```

### Tipos de Acesso
- **Usuários Gerais**: Acesso livre para visualizar sorteios e comprar números
- **Administradores**: Acesso ao painel administrativo via `/admin`

---

## Para Usuários - Como Participar

### 1. Visualizando Sorteios Disponíveis

Ao acessar o sistema, você verá todos os sorteios ativos na página principal.

**Informações Exibidas:**
- Nome e descrição do sorteio
- Preço por número
- Quantidade de números disponíveis
- Data limite para compras
- Percentual já vendido

### 2. Comprando Números

#### Passo 1: Selecionar Sorteio
1. Clique no sorteio desejado
2. Uma janela será aberta com todos os números disponíveis

#### Passo 2: Escolher Números
1. **Números Verdes**: Disponíveis para compra
2. **Números Amarelos**: Pendentes (reservados temporariamente)
3. **Números Azuis**: Aguardando confirmação de pagamento
4. **Números Vermelhos**: Já vendidos

**Como Selecionar:**
- Clique nos números verdes para selecioná-los
- Você pode escolher quantos números quiser
- Clique novamente para desmarcar

#### Passo 3: Preencher Dados
Após selecionar os números, preencha:
- **Nome Completo** (obrigatório)
- **WhatsApp** (obrigatório) - formato: (11) 99999-9999
- **Revendedor** (opcional) - se foi indicado por alguém

#### Passo 4: Confirmar Compra
1. Clique em "Confirmar Compra"
2. Seus números ficam reservados por 30 minutos
3. Uma nova janela abrirá com os dados para pagamento

### 3. Realizando o Pagamento

#### Dados PIX
Na tela de pagamento você verá:
- **Chave PIX** para transferência
- **Valor total** a ser pago
- **Nome do beneficiário**
- **Tempo restante** para pagamento (30 minutos)

#### Fazendo o PIX
1. Abra seu app bancário
2. Faça um PIX usando a chave fornecida
3. Use o valor exato mostrado na tela
4. **Importante**: Guarde o comprovante!

#### Enviando Comprovante
1. Após fazer o PIX, clique em "Escolher arquivo"
2. Selecione a foto/print do comprovante
3. Clique em "Enviar Comprovante"
4. Aguarde a confirmação de envio

### 4. Acompanhando sua Compra

Após enviar o comprovante:
- Seus números ficam com status "Aguardando Confirmação"
- Um administrador analisará seu pagamento
- Você pode acompanhar o status voltando ao sorteio
- A confirmação geralmente ocorre em até 24 horas

### 5. Status dos Números

| Status | Cor | Significado |
|--------|-----|-------------|
| Disponível | 🟢 Verde | Pode ser comprado |
| Pendente | 🟡 Amarelo | Reservado temporariamente |
| Aguardando | 🔵 Azul | Comprovante enviado, aguardando análise |
| Vendido | 🔴 Vermelho | Pagamento confirmado |

---

## Para Administradores - Painel de Controle

### Acessando o Painel Admin

1. Acesse: `[URL_DO_SISTEMA]/admin`
2. Faça login com sua conta Google autorizada
3. O painel será carregado automaticamente

### Dashboard Principal

O dashboard mostra:
- **Estatísticas Gerais**: Total de sorteios, números vendidos, receita
- **Sorteios Recentes**: Últimos sorteios criados
- **Pagamentos Pendentes**: Comprovantes aguardando análise

### Gerenciando Sorteios

#### Criando um Novo Sorteio
1. Vá para "Sorteios" → "Novo Sorteio"
2. Preencha os dados:
   - **Nome**: Título do sorteio
   - **Descrição**: Detalhes do prêmio
   - **Data Limite**: Quando encerra as vendas
   - **Preço**: Valor por número
   - **Total de Números**: Quantos números terá (ex: 100)
   - **Percentuais**: Distribuição dos valores

#### Configurando Percentuais
Os percentuais devem somar 100%:
- **% Prêmio**: Valor destinado ao prêmio
- **% Comissão**: Para revendedores
- **% Departamento**: Para o departamento organizador
- **% Templo**: Para a instituição

**Exemplo:**
- Prêmio: 60%
- Comissão: 10%
- Departamento: 20%
- Templo: 10%
- **Total: 100%**

#### Editando Sorteios
1. Na lista de sorteios, clique em "Editar"
2. Modifique os dados necessários
3. Clique em "Salvar"

**⚠️ Atenção**: Não altere sorteios com números já vendidos

### Gerenciando Pagamentos

#### Analisando Comprovantes
1. Vá para "Pagamentos"
2. Veja a lista de pagamentos pendentes
3. Para cada pagamento:
   - Clique no link do comprovante para visualizar
   - Verifique se o valor está correto
   - Confirme ou rejeite o pagamento

#### Confirmando Pagamentos
1. Clique em "Confirmar" no pagamento
2. O número muda para status "Vendido"
3. O comprador é notificado (se configurado)

#### Rejeitando Pagamentos
1. Clique em "Rejeitar"
2. Informe o motivo da rejeição
3. O número volta a ficar disponível
4. O comprador pode tentar novamente

### Gerenciando Departamentos

#### Criando Departamentos
1. Vá para "Departamentos" → "Novo Departamento"
2. Preencha:
   - **Nome**: Nome do departamento
   - **Responsável**: Pessoa responsável
   - **Contato**: WhatsApp ou email

#### Usando Departamentos
- Departamentos são usados para organizar sorteios
- Cada sorteio pode ser vinculado a um departamento
- Útil para controle de percentuais e relatórios

### Gerenciando Revendedores

#### Cadastrando Revendedores
1. Vá para "Revendedores" → "Novo Revendedor"
2. Preencha:
   - **Nome**: Nome completo
   - **WhatsApp**: Para contato
   - **Email**: Email do revendedor
   - **% Comissão**: Percentual de comissão

#### Comissões
- Revendedores ganham comissão sobre vendas
- O percentual é configurado individualmente
- Relatórios mostram vendas por revendedor

### Gerenciando Prêmios

#### Cadastrando Prêmios
1. Vá para "Prêmios" → "Novo Prêmio"
2. Preencha:
   - **Nome**: Nome do prêmio
   - **Descrição**: Detalhes completos
   - **Valor**: Valor estimado
   - **Categoria**: Tipo do prêmio
   - **Imagem**: URL da foto (opcional)

#### Vinculando Prêmios
- Prêmios podem ser vinculados a sorteios
- Facilita a organização e apresentação
- Melhora a experiência do usuário

---

## Configuração Inicial

### Primeira Configuração do Sistema

#### 1. Configurar Google Sheets
1. Crie uma nova planilha no Google Sheets
2. Copie o ID da planilha da URL
3. Cole no arquivo `Code.gs` na variável `SPREADSHEET_ID`

#### 2. Configurar Google Drive
1. Crie uma pasta no Google Drive para comprovantes
2. Copie o ID da pasta da URL
3. Cole no arquivo `Code.gs` na variável `DRIVE_FOLDER_ID`

#### 3. Executar Inicialização
1. No Google Apps Script, execute a função `inicializarSistema()`
2. Autorize as permissões necessárias
3. Verifique se as abas foram criadas na planilha

#### 4. Configurar Primeiro Admin
1. Execute a função `inicializarSistema()`
2. Seu email será automaticamente cadastrado como admin
3. Acesse `/admin` para testar

### Configurações de PIX

**⚠️ Importante**: Configure os dados PIX no arquivo `PagamentoService.gs`

```javascript
obterChavePix() {
  return {
    tipo: 'email', // ou 'cpf', 'cnpj', 'telefone'
    chave: 'seu-email@exemplo.com',
    nome: 'Nome do Beneficiário',
    banco: 'Nome do Banco'
  };
}
```

---

## Solução de Problemas

### Problemas Comuns

#### "Erro ao carregar sorteios"
**Possíveis causas:**
- Planilha não configurada
- Permissões insuficientes
- ID da planilha incorreto

**Solução:**
1. Verifique o `SPREADSHEET_ID` em `Code.gs`
2. Execute `inicializarSistema()` novamente
3. Verifique permissões da planilha

#### "Número não disponível"
**Possíveis causas:**
- Outro usuário selecionou primeiro
- Número já vendido
- Cache do navegador

**Solução:**
1. Atualize a página (F5)
2. Tente outro número
3. Aguarde alguns minutos e tente novamente

#### "Erro ao enviar comprovante"
**Possíveis causas:**
- Arquivo muito grande
- Formato não suportado
- Pasta do Drive não configurada

**Solução:**
1. Use imagens menores que 5MB
2. Formatos aceitos: JPG, PNG, PDF
3. Verifique `DRIVE_FOLDER_ID` em `Code.gs`

#### "Acesso negado ao painel admin"
**Possíveis causas:**
- Email não cadastrado como admin
- Não logado na conta correta

**Solução:**
1. Verifique se está logado na conta correta
2. Execute `criarUsuarioAdmin()` com seu email
3. Limpe cache e cookies do navegador

### Problemas de Performance

#### Sistema lento
**Soluções:**
1. Limite o número de sorteios ativos
2. Archive sorteios antigos
3. Limpe dados desnecessários da planilha

#### Erro de timeout
**Soluções:**
1. Reduza o número de números por sorteio
2. Processe uploads em lotes menores
3. Otimize consultas à planilha

---

## Perguntas Frequentes

### Para Usuários

**P: Posso cancelar uma compra?**
R: Sim, se ainda estiver no período de 30 minutos e não tiver enviado o comprovante. Após esse tempo, o número é liberado automaticamente.

**P: E se eu enviar o comprovante errado?**
R: Entre em contato com o administrador. Ele pode rejeitar o pagamento e você pode tentar novamente.

**P: Quanto tempo demora para confirmar o pagamento?**
R: Geralmente até 24 horas em dias úteis. Depende da disponibilidade do administrador.

**P: Posso comprar vários números de uma vez?**
R: Sim! Selecione quantos números quiser antes de confirmar a compra.

**P: O sistema funciona no celular?**
R: Sim, o sistema é totalmente responsivo e funciona perfeitamente em celulares e tablets.

### Para Administradores

**P: Como fazer backup dos dados?**
R: Os dados ficam no Google Sheets. Faça cópias regulares da planilha e da pasta do Drive.

**P: Posso ter mais de um administrador?**
R: Sim, execute a função `criarUsuarioAdmin()` para cada email que deve ter acesso.

**P: Como gerar relatórios?**
R: Use as funcionalidades nativas do Google Sheets para criar relatórios personalizados com os dados.

**P: Posso personalizar as cores e layout?**
R: Sim, edite o arquivo `Styles.html` para personalizar a aparência do sistema.

**P: Como configurar notificações automáticas?**
R: Isso requer desenvolvimento adicional. Considere integrar com APIs de WhatsApp ou email.

### Técnicas

**P: Como atualizar o sistema?**
R: Use `clasp push` para enviar atualizações do código local para o Apps Script.

**P: Posso integrar com outros sistemas?**
R: Sim, o sistema pode ser expandido com APIs e integrações personalizadas.

**P: Como migrar para outro servidor?**
R: O sistema roda no Google Apps Script. Para migrar, você precisaria reescrever para outra plataforma.

**P: Há limite de usuários simultâneos?**
R: O Google Apps Script tem limites de execução. Para alto volume, considere otimizações ou outras plataformas.

---

## Suporte e Contato

### Documentação Adicional
- `README.md` - Informações técnicas
- `VERSOES.md` - Histórico de atualizações
- `DESCRICAO.md` - Arquitetura do sistema

### Logs e Depuração
- Acesse o Google Apps Script Editor
- Vá em "Execuções" para ver logs
- Use `console.log()` para debug personalizado

### Atualizações
- Acompanhe o repositório GitHub para novas versões
- Leia sempre o `VERSOES.md` antes de atualizar
- Faça backup antes de aplicar atualizações

---

**Sistema de Rifas Digital v1.0.0**  
*Manual atualizado em Janeiro de 2025*

Para suporte técnico, consulte a documentação do projeto ou abra uma issue no repositório GitHub.