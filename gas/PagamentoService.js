/**
 * Serviço de Pagamentos - Gerencia compras e comprovantes
 */

const PagamentoService = {
  
  /**
   * Processa a compra de um número
   */
  processarCompra(dados) {
    try {
      // Validar dados obrigatórios
      if (!dados.sorteioId || !dados.numero || !dados.nome || !dados.whatsapp) {
        throw new Error('Dados obrigatórios não fornecidos');
      }
      
      // Verificar se o sorteio existe e está ativo
      const sorteio = DatabaseService.obterPorId('Sorteios', dados.sorteioId);
      if (!sorteio) {
        throw new Error('Sorteio não encontrado');
      }
      
      if (sorteio.Status !== 'Ativo') {
        throw new Error('Sorteio não está ativo');
      }
      
      // Verificar data limite
      const agora = new Date();
      const dataFim = new Date(sorteio['Data Fim']);
      if (dataFim <= agora) {
        throw new Error('Prazo para compra expirado');
      }
      
      // Reservar o número
      const resultado = SorteioService.reservarNumero(dados.sorteioId, dados.numero, {
        nome: dados.nome,
        whatsapp: dados.whatsapp,
        revendedorId: dados.revendedorId || '',
        valor: parseFloat(sorteio.Preço)
      });
      
      if (resultado.success) {
        return {
          success: true,
          message: 'Número reservado! Você tem 30 minutos para enviar o comprovante.',
          dadosPagamento: {
            valor: parseFloat(sorteio.Preço),
            chavePix: this.obterChavePix(),
            numeroReservado: dados.numero,
            tempoLimite: new Date(Date.now() + 30 * 60 * 1000) // 30 minutos
          }
        };
      } else {
        throw new Error('Não foi possível reservar o número');
      }
      
    } catch (error) {
      console.error('Erro ao processar compra:', error);
      return { success: false, error: error.message };
    }
  },
  
  /**
   * Processa upload de comprovante
   */
  processarUpload(requestData) {
    try {
      const dados = JSON.parse(requestData.parameter.dados || '{}');
      const arquivo = requestData.parameter.comprovante;
      
      if (!arquivo) {
        throw new Error('Comprovante não fornecido');
      }
      
      if (!dados.sorteioId || !dados.numero) {
        throw new Error('Dados de identificação não fornecidos');
      }
      
      // Verificar se o número está pendente
      const numeros = DatabaseService.buscar('Números', 'Sorteio ID', dados.sorteioId);
      const numero = numeros.find(n => 
        parseInt(n.Número) === parseInt(dados.numero) && n.Status === 'Pendente'
      );
      
      if (!numero) {
        throw new Error('Número não encontrado ou não está pendente');
      }
      
      // Fazer upload do comprovante para o Drive
      const urlComprovante = this.salvarComprovante(arquivo, dados);
      
      // Atualizar status do número
      DatabaseService.atualizar('Números', numero.ID, {
        'Status': 'Aguardando Confirmação',
        'Comprovante URL': urlComprovante,
        'Data Compra': new Date()
      });
      
      console.log(`Comprovante enviado para número ${dados.numero}`);
      
      return {
        success: true,
        message: 'Comprovante enviado com sucesso! Aguarde a confirmação do pagamento.'
      };
      
    } catch (error) {
      console.error('Erro ao processar upload:', error);
      return { success: false, error: error.message };
    }
  },
  
  /**
   * Salva comprovante no Google Drive
   */
  salvarComprovante(arquivo, dados) {
    try {
      if (!CONFIG.DRIVE_FOLDER_ID) {
        throw new Error('Pasta do Drive não configurada');
      }
      
      const folder = DriveApp.getFolderById(CONFIG.DRIVE_FOLDER_ID);
      
      // Decodificar arquivo base64
      const arquivoBlob = Utilities.newBlob(
        Utilities.base64Decode(arquivo.split(',')[1]),
        arquivo.split(';')[0].split(':')[1],
        `comprovante_${dados.sorteioId}_${dados.numero}_${new Date().getTime()}.jpg`
      );
      
      // Salvar arquivo
      const arquivoSalvo = folder.createFile(arquivoBlob);
      
      // Tornar arquivo público para visualização
      arquivoSalvo.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      
      console.log(`Comprovante salvo: ${arquivoSalvo.getId()}`);
      
      return `https://drive.google.com/file/d/${arquivoSalvo.getId()}/view`;
      
    } catch (error) {
      console.error('Erro ao salvar comprovante:', error);
      throw new Error('Falha ao salvar comprovante no Drive');
    }
  },
  
  /**
   * Obtém a chave PIX configurada
   */
  obterChavePix() {
    try {
      // Buscar configuração de PIX
      // Por enquanto, retornar uma chave de exemplo
      // Em produção, isso deveria vir de uma configuração
      return {
        tipo: 'email',
        chave: 'pagamentos@exemplo.com',
        nome: 'Sistema de Rifas',
        banco: 'Banco do Brasil'
      };
    } catch (error) {
      console.error('Erro ao obter chave PIX:', error);
      return null;
    }
  },
  
  /**
   * Lista pagamentos pendentes de confirmação
   */
  listarPagamentosPendentes() {
    try {
      const numeros = DatabaseService.obterDados('Números');
      
      return numeros.filter(numero => 
        numero.Status === 'Aguardando Confirmação' && numero['Comprovante URL']
      ).map(numero => {
        const sorteio = DatabaseService.obterPorId('Sorteios', numero['Sorteio ID']);
        
        return {
          id: numero.ID,
          sorteioId: numero['Sorteio ID'],
          sorteioNome: sorteio ? sorteio.Nome : 'N/A',
          numero: numero.Número,
          compradorNome: numero['Comprador Nome'],
          compradorWhatsapp: numero['Comprador WhatsApp'],
          valor: numero['Valor Pago'] || (sorteio ? sorteio.Preço : 0),
          dataCompra: numero['Data Compra'],
          comprovanteUrl: numero['Comprovante URL'],
          revendedorId: numero['Revendedor ID']
        };
      }).sort((a, b) => new Date(b.dataCompra) - new Date(a.dataCompra));
      
    } catch (error) {
      console.error('Erro ao listar pagamentos pendentes:', error);
      return [];
    }
  },
  
  /**
   * Confirma um pagamento
   */
  confirmarPagamento(numeroId, confirmadoPor) {
    try {
      const numero = DatabaseService.obterPorId('Números', numeroId);
      
      if (!numero) {
        throw new Error('Número não encontrado');
      }
      
      if (numero.Status !== 'Aguardando Confirmação') {
        throw new Error('Número não está aguardando confirmação');
      }
      
      // Atualizar status
      DatabaseService.atualizar('Números', numeroId, {
        'Status': 'Vendido',
        'Data Confirmação': new Date(),
        'Confirmado Por': confirmadoPor
      });
      
      console.log(`Pagamento confirmado para número ${numero.Número}`);
      
      return { success: true, message: 'Pagamento confirmado com sucesso' };
      
    } catch (error) {
      console.error('Erro ao confirmar pagamento:', error);
      throw error;
    }
  },
  
  /**
   * Rejeita um pagamento
   */
  rejeitarPagamento(numeroId, motivo, rejeitadoPor) {
    try {
      const numero = DatabaseService.obterPorId('Números', numeroId);
      
      if (!numero) {
        throw new Error('Número não encontrado');
      }
      
      if (numero.Status !== 'Aguardando Confirmação') {
        throw new Error('Número não está aguardando confirmação');
      }
      
      // Limpar dados e voltar para disponível
      DatabaseService.atualizar('Números', numeroId, {
        'Status': 'Disponível',
        'Comprador Nome': '',
        'Comprador WhatsApp': '',
        'Comprovante URL': '',
        'Data Compra': '',
        'Revendedor ID': '',
        'Valor Pago': '',
        'Motivo Rejeição': motivo,
        'Rejeitado Por': rejeitadoPor,
        'Data Rejeição': new Date()
      });
      
      console.log(`Pagamento rejeitado para número ${numero.Número}: ${motivo}`);
      
      return { success: true, message: 'Pagamento rejeitado. Número liberado.' };
      
    } catch (error) {
      console.error('Erro ao rejeitar pagamento:', error);
      throw error;
    }
  }
};