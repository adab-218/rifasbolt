# Descrição Técnica - Sistema de Rifas Digital

## Arquitetura do Sistema

### Visão Geral
O sistema foi desenvolvido seguindo princípios de arquitetura limpa, com separação clara entre camadas de apresentação, lógica de negócio e persistência de dados.

### Camadas do Sistema

#### 1. Camada de Apresentação (Frontend)
- **Tecnologias**: HTML5, CSS3, JavaScript ES6+
- **Responsabilidades**: Interface do usuário, validação client-side, experiência do usuário
- **Componentes**:
  - Interface de compra de números
  - Painel administrativo
  - Sistema de autenticação
  - Upload de arquivos

#### 2. Camada de Lógica de Negócio (Backend)
- **Tecnologia**: Google Apps Script
- **Responsabilidades**: Regras de negócio, validações, processamento
- **Serviços**:
  - `SorteioService`: Gestão de sorteios
  - `PagamentoService`: Processamento de pagamentos
  - `AdminService`: Funcionalidades administrativas
  - `AuthService`: Autenticação e autorização

#### 3. Camada de Persistência
- **Tecnologia**: Google Sheets
- **Responsabilidades**: Armazenamento e recuperação de dados
- **Estruturas**:
  - Tabelas normalizadas
  - Índices para consultas rápidas
  - Validação de integridade

## Regras de Negócio Implementadas

### Gestão de Sorteios
1. **Criação**: Configuração de data, preço, quantidade de números
2. **Percentuais**: Distribuição automática entre prêmio, comissão, departamento, templo
3. **Status**: Controle do ciclo de vida do sorteio
4. **Validações**: Verificação de consistência de dados

### Gestão de Números
1. **Estados**: Disponível → Pendente → Aguardando → Vendido
2. **Reserva**: Timeout automático para números pendentes
3. **Validação**: Verificação de disponibilidade em tempo real
4. **Sincronização**: Atualização imediata entre usuários

### Processamento de Pagamentos
1. **Upload**: Comprovantes armazenados no Google Drive
2. **Validação**: Verificação manual pelo administrador
3. **Aprovação**: Mudança automática de status
4. **Rejeição**: Liberação do número para nova venda

## Estrutura de Dados

### Tabela: Sorteios
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | String | Identificador único |
| nome | String | Nome do sorteio |
| descricao | String | Descrição detalhada |
| dataFim | Date | Data limite para compras |
| preco | Number | Preço por número |
| totalNumeros | Number | Quantidade total de números |
| status | String | Status do sorteio |
| percentualPremio | Number | % destinado ao prêmio |
| percentualComissao | Number | % comissão revendedor |
| percentualDepartamento | Number | % destinado ao departamento |
| percentualTemplo | Number | % destinado ao templo |

### Tabela: Números
| Campo | Tipo | Descrição |
|-------|------|-----------|
| sorteioId | String | ID do sorteio |
| numero | Number | Número da rifa |
| status | String | Status atual |
| compradorNome | String | Nome do comprador |
| compradorWhatsapp | String | WhatsApp do comprador |
| dataCompra | Date | Data da compra |
| comprovanteUrl | String | URL do comprovante |
| revendedorId | String | ID do revendedor |

### Tabela: Departamentos
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | String | Identificador único |
| nome | String | Nome do departamento |
| responsavel | String | Nome do responsável |
| contato | String | Contato do responsável |
| status | String | Status ativo/inativo |

### Tabela: Revendedores
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | String | Identificador único |
| nome | String | Nome do revendedor |
| whatsapp | String | WhatsApp para contato |
| email | String | Email do revendedor |
| percentualComissao | Number | % de comissão |
| status | String | Status ativo/inativo |

### Tabela: Prêmios
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | String | Identificador único |
| nome | String | Nome do prêmio |
| descricao | String | Descrição detalhada |
| valor | Number | Valor estimado |
| categoria | String | Categoria do prêmio |
| imagemUrl | String | URL da imagem |

## Funcionalidades Técnicas

### Autenticação e Autorização
- Sistema baseado em sessões do Google Apps Script
- Controle de acesso por perfil de usuário
- Timeout automático de sessão
- Logs de auditoria de acesso

### Validação de Dados
- Validação client-side com JavaScript
- Validação server-side no Apps Script
- Sanitização de inputs
- Tratamento de dados mal formatados

### Integração com Google Services
- **Google Sheets**: Armazenamento de dados estruturados
- **Google Drive**: Armazenamento de comprovantes
- **Gmail**: Envio de notificações (futuro)
- **Google Apps Script**: Runtime e hosting

### Otimizações de Performance
- Cache de dados frequentemente acessados
- Paginação de resultados grandes
- Carregamento assíncrono de componentes
- Compressão de recursos estáticos

## Segurança Implementada

### Proteção de Dados
- Validação de entrada rigorosa
- Escape de dados de saída
- Controle de acesso baseado em roles
- Logs de auditoria completos

### Prevenção de Ataques
- Proteção contra CSRF
- Validação de origem das requisições
- Limitação de taxa de requisições
- Sanitização de uploads

## Manutenibilidade

### Código Limpo
- Separação de responsabilidades
- Nomenclatura clara e consistente
- Documentação inline
- Testes unitários (planejado)

### Monitoramento
- Logs detalhados de operações
- Métricas de performance
- Alertas de erro
- Backup automático de dados

Este sistema foi projetado para ser robusto, escalável e fácil de manter, seguindo as melhores práticas de desenvolvimento de software.