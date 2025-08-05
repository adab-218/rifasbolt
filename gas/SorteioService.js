/**
 * Serviço de Sorteios - Gerencia a lógica de sorteios e números
 */

const SorteioService = {
  
  /**
   * Lista todos os sorteios ativos
   */
  listarSorteiosAtivos() {
    try {
      const sorteios = DatabaseService.obterDados('Sorteios');
      
      if (!sorteios || sorteios.length === 0) {
        return [];
      }
      
      const agora = new Date();
      
      return sorteios.filter(sorteio => {
        try {
          const dataFim = new Date(sorteio['Data Fim']);
          return sorteio.Status === 'Ativo' && dataFim > agora;
        } catch (error) {
          console.error('Erro ao processar sorteio:', error);
          return false;
        }
      }).map(sorteio => {
        try {
          // Calcular estatísticas do sorteio
          const stats = this.obterEstatisticasSorteio(sorteio.ID);
          
          return {
            id: sorteio.ID || '',
            nome: sorteio.Nome || 'Sorteio sem nome',
            descricao: sorteio.Descrição || 'Sem descrição',
            dataFim: sorteio['Data Fim'] || null,
            preco: parseFloat(sorteio.Preço) || 0,
            totalNumeros: parseInt(sorteio['Total Números']) || 0,
            numerosVendidos: stats ? stats.vendidos : 0,
            numerosPendentes: stats ? stats.pendentes : 0,
            numerosDisponiveis: stats ? stats.disponiveis : 0,
            percentualVendido: stats ? stats.percentual : 0
          };
        } catch (error) {
          console.error('Erro ao processar sorteio:', error);
          return {
            id: sorteio.ID || '',
            nome: 'Erro ao carregar',
            descricao: 'Erro ao carregar dados',
            dataFim: null,
            preco: 0,
            totalNumeros: 0,
            numerosVendidos: 0,
            numerosPendentes: 0,
            numerosDisponiveis: 0,
            percentualVendido: 0
          };
        }
      });
    } catch (error) {
      console.error('Erro ao listar sorteios:', error);
      return [];
    }
  },
  
  /**
   * Obtém detalhes de um sorteio específico
   */
  obterSorteio(sorteioId) {
    try {
      const sorteio = DatabaseService.obterPorId('Sorteios', sorteioId);
      
      if (!sorteio) {
        throw new Error('Sorteio não encontrado');
      }
      
      const numeros = this.obterNumerosSorteio(sorteioId);
      const stats = this.obterEstatisticasSorteio(sorteioId);
      
      return {
        id: sorteio.ID,
        nome: sorteio.Nome,
        descricao: sorteio.Descrição,
        dataFim: sorteio['Data Fim'],
        preco: parseFloat(sorteio.Preço) || 0,
        totalNumeros: parseInt(sorteio['Total Números']) || 0,
        status: sorteio.Status,
        percentuais: {
          premio: parseFloat(sorteio['% Prêmio']) || 0,
          comissao: parseFloat(sorteio['% Comissão']) || 0,
          departamento: parseFloat(sorteio['% Departamento']) || 0,
          templo: parseFloat(sorteio['% Templo']) || 0
        },
        numeros: numeros,
        estatisticas: stats
      };
    } catch (error) {
      console.error('Erro ao obter sorteio:', error);
      throw error;
    }
  },
  
  /**
   * Obtém números de um sorteio
   */
  obterNumerosSorteio(sorteioId) {
    try {
      const numeros = DatabaseService.buscar('Números', 'Sorteio ID', sorteioId);
      
      // Criar mapa de números existentes
      const numerosMap = {};
      numeros.forEach(numero => {
        const num = parseInt(numero.Número);
        if (!isNaN(num)) {
          numerosMap[num] = {
            numero: num,
            status: numero.Status || 'Disponível',
            compradorNome: numero['Comprador Nome'] || '',
            compradorWhatsapp: numero['Comprador WhatsApp'] || '',
            dataCompra: numero['Data Compra'] || '',
            revendedorId: numero['Revendedor ID'] || ''
          };
        }
      });
      
      // Obter total de números do sorteio
      const sorteio = DatabaseService.obterPorId('Sorteios', sorteioId);
      const totalNumeros = parseInt(sorteio['Total Números']) || 100;
      
      // Criar array com todos os números
      const todosNumeros = [];
      for (let i = 1; i <= totalNumeros; i++) {
        todosNumeros.push(numerosMap[i] || {
          numero: i,
          status: 'Disponível',
          compradorNome: '',
          compradorWhatsapp: '',
          dataCompra: '',
          revendedorId: ''
        });
      }
      
      return todosNumeros;
    } catch (error) {
      console.error('Erro ao obter números:', error);
      return [];
    }
  },
  
  /**
   * Calcula estatísticas de um sorteio
   */
  obterEstatisticasSorteio(sorteioId) {
    try {
      const numeros = this.obterNumerosSorteio(sorteioId);
      
      const stats = {
        disponiveis: 0,
        pendentes: 0,
        aguardando: 0,
        vendidos: 0
      };
      
      numeros.forEach(numero => {
        switch (numero.status) {
          case 'Disponível':
            stats.disponiveis++;
            break;
          case 'Pendente':
            stats.pendentes++;
            break;
          case 'Aguardando Confirmação':
            stats.aguardando++;
            break;
          case 'Vendido':
            stats.vendidos++;
            break;
        }
      });
      
      stats.percentual = numeros.length > 0 ? 
        Math.round((stats.vendidos / numeros.length) * 100) : 0;
      
      return stats;
    } catch (error) {
      console.error('Erro ao calcular estatísticas:', error);
      return { disponiveis: 0, pendentes: 0, aguardando: 0, vendidos: 0, percentual: 0 };
    }
  },
  
  /**
   * Reserva um número para compra
   */
  reservarNumero(sorteioId, numero, dados) {
    try {
      // Verificar se o número está disponível
      const numeroExistente = DatabaseService.buscar('Números', 'Sorteio ID', sorteioId)
        .find(n => parseInt(n.Número) === parseInt(numero));
      
      if (numeroExistente && numeroExistente.Status !== 'Disponível') {
        throw new Error('Número não está disponível');
      }
      
      const dadosNumero = {
        'Sorteio ID': sorteioId,
        'Número': numero,
        'Status': 'Pendente',
        'Comprador Nome': dados.nome || '',
        'Comprador WhatsApp': dados.whatsapp || '',
        'Data Compra': new Date(),
        'Revendedor ID': dados.revendedorId || '',
        'Valor Pago': dados.valor || 0
      };
      
      if (numeroExistente) {
        // Atualizar número existente
        DatabaseService.atualizar('Números', numeroExistente.ID, dadosNumero);
      } else {
        // Criar novo número
        DatabaseService.inserir('Números', dadosNumero);
      }
      
      // Agendar liberação automática do número em 30 minutos
      this.agendarLiberacaoNumero(sorteioId, numero);
      
      console.log(`Número ${numero} reservado para ${dados.nome}`);
      return { success: true, message: 'Número reservado com sucesso' };
      
    } catch (error) {
      console.error('Erro ao reservar número:', error);
      throw error;
    }
  },
  
  /**
   * Agenda liberação automática de número pendente
   */
  agendarLiberacaoNumero(sorteioId, numero) {
    try {
      // Criar trigger para liberar o número em 30 minutos
      const triggerName = `liberar_${sorteioId}_${numero}`;
      
      ScriptApp.newTrigger('liberarNumeroPendente')
        .timeBased()
        .after(30 * 60 * 1000) // 30 minutos
        .create();
        
      // Salvar dados do trigger em uma propriedade
      PropertiesService.getScriptProperties().setProperty(
        triggerName,
        JSON.stringify({ sorteioId, numero, timestamp: new Date().getTime() })
      );
      
    } catch (error) {
      console.error('Erro ao agendar liberação:', error);
    }
  },
  
  /**
   * Cria um novo sorteio
   */
  criarSorteio(dados) {
    try {
      // Validar dados
      if (!dados.nome || !dados.dataFim || !dados.preco || !dados.totalNumeros) {
        throw new Error('Dados obrigatórios não fornecidos');
      }
      
      // Validar percentuais
      const totalPercentual = (dados.percentualPremio || 0) + 
                             (dados.percentualComissao || 0) + 
                             (dados.percentualDepartamento || 0) + 
                             (dados.percentualTemplo || 0);
      
      if (Math.abs(totalPercentual - 100) > 0.01) {
        throw new Error('A soma dos percentuais deve ser 100%');
      }
      
      const sorteio = {
        'Nome': dados.nome,
        'Descrição': dados.descricao || '',
        'Data Fim': new Date(dados.dataFim),
        'Preço': parseFloat(dados.preco),
        'Total Números': parseInt(dados.totalNumeros),
        'Status': 'Ativo',
        '% Prêmio': dados.percentualPremio || 0,
        '% Comissão': dados.percentualComissao || 0,
        '% Departamento': dados.percentualDepartamento || 0,
        '% Templo': dados.percentualTemplo || 0,
        'Criado Em': new Date(),
        'Criado Por': Session.getActiveUser().getEmail()
      };
      
      const sorteioId = DatabaseService.inserir('Sorteios', sorteio);
      
      console.log(`Sorteio criado: ${sorteioId} - ${dados.nome}`);
      return { success: true, id: sorteioId, message: 'Sorteio criado com sucesso' };
      
    } catch (error) {
      console.error('Erro ao criar sorteio:', error);
      throw error;
    }
  }
};

/**
 * Função trigger para liberar números pendentes
 */
function liberarNumeroPendente(e) {
  try {
    // Esta função seria chamada pelos triggers agendados
    // Implementar lógica para liberar números pendentes expirados
    console.log('Liberando números pendentes expirados...');
    
    // Aqui seria implementada a lógica para verificar e liberar números
    // que estão pendentes há mais de 30 minutos
    
  } catch (error) {
    console.error('Erro ao liberar números pendentes:', error);
  }
}

function listarSorteiosAtivos() {
  return SorteioService.listarSorteiosAtivos();
}

function obterSorteio(sorteioId) {
  return SorteioService.obterSorteio(sorteioId);
}