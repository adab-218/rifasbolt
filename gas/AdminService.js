/**
 * Serviço Administrativo - Gerencia funcionalidades do painel admin
 */

const AdminService = {
  
  /**
   * Verifica se o usuário atual é administrador
   */
  verificarPermissaoAdmin() {
    try {
      const email = Session.getActiveUser().getEmail();
      const usuario = DatabaseService.buscar('Usuários', 'Email', email)[0];
      
      return usuario && usuario.Tipo === 'admin' && usuario.Status === 'Ativo';
    } catch (error) {
      console.error('Erro ao verificar permissão:', error);
      return false;
    }
  },
  
  /**
   * Cria usuário administrador
   */
  criarUsuarioAdmin(dados) {
    try {
      // Verificar se já existe
      const existente = DatabaseService.buscar('Usuários', 'Email', dados.email)[0];
      
      if (existente) {
        console.log('Usuário admin já existe:', dados.email);
        return { success: true, message: 'Usuário já existe' };
      }
      
      const usuario = {
        'Email': dados.email,
        'Nome': dados.nome || 'Administrador',
        'Tipo': 'admin',
        'Status': 'Ativo',
        'Criado Em': new Date()
      };
      
      const usuarioId = DatabaseService.inserir('Usuários', usuario);
      
      console.log(`Usuário admin criado: ${usuarioId}`);
      return { success: true, id: usuarioId, message: 'Usuário admin criado' };
      
    } catch (error) {
      console.error('Erro ao criar usuário admin:', error);
      throw error;
    }
  },
  
  /**
   * Confirma pagamento
   */
  confirmarPagamento(dados) {
    try {
      if (!this.verificarPermissaoAdmin()) {
        throw new Error('Acesso negado');
      }
      
      const confirmadoPor = Session.getActiveUser().getEmail();
      return PagamentoService.confirmarPagamento(dados.numeroId, confirmadoPor);
      
    } catch (error) {
      console.error('Erro ao confirmar pagamento (admin):', error);
      throw error;
    }
  },
  
  /**
   * Rejeita pagamento
   */
  rejeitarPagamento(dados) {
    try {
      if (!this.verificarPermissaoAdmin()) {
        throw new Error('Acesso negado');
      }
      
      const rejeitadoPor = Session.getActiveUser().getEmail();
      return PagamentoService.rejeitarPagamento(dados.numeroId, dados.motivo, rejeitadoPor);
      
    } catch (error) {
      console.error('Erro ao rejeitar pagamento (admin):', error);
      throw error;
    }
  },
  
  /**
   * Obtém dados do dashboard
   */
  obterDadosDashboard() {
    try {
      if (!this.verificarPermissaoAdmin()) {
        throw new Error('Acesso negado');
      }
      
      const sorteios = DatabaseService.obterDados('Sorteios');
      const numeros = DatabaseService.obterDados('Números');
      const pagamentosPendentes = PagamentoService.listarPagamentosPendentes();
      
      // Calcular estatísticas
      const stats = {
        totalSorteios: sorteios ? sorteios.length : 0,
        sorteiosAtivos: sorteios ? sorteios.filter(s => s.Status === 'Ativo').length : 0,
        totalNumeros: numeros ? numeros.length : 0,
        numerosVendidos: numeros ? numeros.filter(n => n.Status === 'Vendido').length : 0,
        pagamentosPendentes: pagamentosPendentes ? pagamentosPendentes.length : 0,
        receitaTotal: numeros
          ? numeros.filter(n => n.Status === 'Vendido')
                   .reduce((total, n) => total + (parseFloat(n['Valor Pago']) || 0), 0)
          : 0
      };
      
      // Sorteios recentes
      const sorteiosRecentes = sorteios && sorteios.length > 0
        ? sorteios
            .sort((a, b) => {
              const dataA = new Date(a['Criado Em'] || 0);
              const dataB = new Date(b['Criado Em'] || 0);
              return dataB - dataA;
            })
            .slice(0, 5)
            .map(sorteio => {
              try {
                const estatisticas = SorteioService.obterEstatisticasSorteio(sorteio.ID);
                return {
                  id: sorteio.ID || '',
                  nome: sorteio.Nome || 'Sem nome',
                  status: sorteio.Status || 'Indefinido',
                  dataFim: sorteio['Data Fim'] || null,
                  totalNumeros: sorteio['Total Números'] || 0,
                  vendidos: estatisticas ? estatisticas.vendidos : 0,
                  percentual: estatisticas ? estatisticas.percentual : 0
                };
              } catch (error) {
                console.error('Erro ao processar sorteio:', error);
                return {
                  id: sorteio.ID || '',
                  nome: sorteio.Nome || 'Erro ao carregar',
                  status: 'Erro',
                  dataFim: null,
                  totalNumeros: 0,
                  vendidos: 0,
                  percentual: 0
                };
              }
            })
        : [];
      
      return {
        success: true,
        dados: {
          estatisticas: stats,
          sorteiosRecentes: sorteiosRecentes,
          pagamentosPendentes: pagamentosPendentes ? pagamentosPendentes.slice(0, 10) : []
        }
      };
      
    } catch (error) {
      console.error('Erro ao obter dados do dashboard:', error);
      return { success: false, error: error.message };
    }
  },
  
  /**
   * Gerencia departamentos
   */
  gerenciarDepartamentos(acao, dados) {
    try {
      if (!this.verificarPermissaoAdmin()) {
        throw new Error('Acesso negado');
      }
      
      switch (acao) {
        case 'listar':
          return {
            success: true,
            dados: DatabaseService.obterDados('Departamentos')
          };
          
        case 'criar':
          const departamento = {
            'Nome': dados.nome,
            'Responsável': dados.responsavel || '',
            'Contato': dados.contato || '',
            'Status': 'Ativo',
            'Criado Em': new Date()
          };
          
          const id = DatabaseService.inserir('Departamentos', departamento);
          return { success: true, id: id, message: 'Departamento criado' };
          
        case 'atualizar':
          DatabaseService.atualizar('Departamentos', dados.id, {
            'Nome': dados.nome,
            'Responsável': dados.responsavel,
            'Contato': dados.contato,
            'Status': dados.status
          });
          return { success: true, message: 'Departamento atualizado' };
          
        default:
          throw new Error('Ação não reconhecida');
      }
      
    } catch (error) {
      console.error('Erro ao gerenciar departamentos:', error);
      throw error;
    }
  },
  
  /**
   * Gerencia revendedores
   */
  gerenciarRevendedores(acao, dados) {
    try {
      if (!this.verificarPermissaoAdmin()) {
        throw new Error('Acesso negado');
      }
      
      switch (acao) {
        case 'listar':
          return {
            success: true,
            dados: DatabaseService.obterDados('Revendedores')
          };
          
        case 'criar':
          const revendedor = {
            'Nome': dados.nome,
            'WhatsApp': dados.whatsapp || '',
            'Email': dados.email || '',
            '% Comissão': parseFloat(dados.percentualComissao) || 0,
            'Status': 'Ativo',
            'Criado Em': new Date()
          };
          
          const id = DatabaseService.inserir('Revendedores', revendedor);
          return { success: true, id: id, message: 'Revendedor criado' };
          
        case 'atualizar':
          DatabaseService.atualizar('Revendedores', dados.id, {
            'Nome': dados.nome,
            'WhatsApp': dados.whatsapp,
            'Email': dados.email,
            '% Comissão': parseFloat(dados.percentualComissao),
            'Status': dados.status
          });
          return { success: true, message: 'Revendedor atualizado' };
          
        default:
          throw new Error('Ação não reconhecida');
      }
      
    } catch (error) {
      console.error('Erro ao gerenciar revendedores:', error);
      throw error;
    }
  },
  
  /**
   * Gerencia prêmios
   */
  gerenciarPremios(acao, dados) {
    try {
      if (!this.verificarPermissaoAdmin()) {
        throw new Error('Acesso negado');
      }
      
      switch (acao) {
        case 'listar':
          return {
            success: true,
            dados: DatabaseService.obterDados('Prêmios')
          };
          
        case 'criar':
          const premio = {
            'Nome': dados.nome,
            'Descrição': dados.descricao || '',
            'Valor': parseFloat(dados.valor) || 0,
            'Categoria': dados.categoria || '',
            'Imagem URL': dados.imagemUrl || '',
            'Status': 'Ativo'
          };
          
          const id = DatabaseService.inserir('Prêmios', premio);
          return { success: true, id: id, message: 'Prêmio criado' };
          
        case 'atualizar':
          DatabaseService.atualizar('Prêmios', dados.id, {
            'Nome': dados.nome,
            'Descrição': dados.descricao,
            'Valor': parseFloat(dados.valor),
            'Categoria': dados.categoria,
            'Imagem URL': dados.imagemUrl,
            'Status': dados.status
          });
          return { success: true, message: 'Prêmio atualizado' };
          
        default:
          throw new Error('Ação não reconhecida');
      }
      
    } catch (error) {
      console.error('Erro ao gerenciar prêmios:', error);
      throw error;
    }
  }
};