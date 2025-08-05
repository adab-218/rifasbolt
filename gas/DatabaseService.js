/**
 * Serviço de Banco de Dados - Gerencia operações com Google Sheets
 */

const DatabaseService = {
  
  /**
   * Inicializa as planilhas necessárias
   */
  inicializarPlanilhas() {
    try {
      const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
      
      // Criar abas se não existirem
      this.criarAbaSeNaoExiste(spreadsheet, 'Sorteios', [
        'ID', 'Nome', 'Descrição', 'Data Fim', 'Preço', 'Total Números', 
        'Status', '% Prêmio', '% Comissão', '% Departamento', '% Templo',
        'Criado Em', 'Criado Por'
      ]);
      
      this.criarAbaSeNaoExiste(spreadsheet, 'Números', [
        'Sorteio ID', 'Número', 'Status', 'Comprador Nome', 'Comprador WhatsApp',
        'Data Compra', 'Comprovante URL', 'Revendedor ID', 'Valor Pago',
        'Data Confirmação', 'Confirmado Por'
      ]);
      
      this.criarAbaSeNaoExiste(spreadsheet, 'Departamentos', [
        'ID', 'Nome', 'Responsável', 'Contato', 'Status', 'Criado Em'
      ]);
      
      this.criarAbaSeNaoExiste(spreadsheet, 'Revendedores', [
        'ID', 'Nome', 'WhatsApp', 'Email', '% Comissão', 'Status', 'Criado Em'
      ]);
      
      this.criarAbaSeNaoExiste(spreadsheet, 'Prêmios', [
        'ID', 'Nome', 'Descrição', 'Valor', 'Categoria', 'Imagem URL', 'Status'
      ]);
      
      this.criarAbaSeNaoExiste(spreadsheet, 'Usuários', [
        'ID', 'Email', 'Nome', 'Tipo', 'Status', 'Último Acesso', 'Criado Em'
      ]);
      
      console.log('Planilhas inicializadas com sucesso');
      
    } catch (error) {
      console.error('Erro ao inicializar planilhas:', error);
      throw new Error(`Falha na inicialização das planilhas: ${error.message}`);
    }
  },
  
  /**
   * Cria uma aba se ela não existir
   */
  criarAbaSeNaoExiste(spreadsheet, nomeAba, cabecalhos) {
    try {
      let sheet = spreadsheet.getSheetByName(nomeAba);
      
      if (!sheet) {
        sheet = spreadsheet.insertSheet(nomeAba);
        sheet.getRange(1, 1, 1, cabecalhos.length).setValues([cabecalhos]);
        sheet.getRange(1, 1, 1, cabecalhos.length).setFontWeight('bold');
        sheet.setFrozenRows(1);
        console.log(`Aba '${nomeAba}' criada com sucesso`);
      } else {
        console.log(`Aba '${nomeAba}' já existe`);
      }
      
      return sheet;
    } catch (error) {
      console.error(`Erro ao criar aba ${nomeAba}:`, error);
      throw error;
    }
  },
  
  /**
   * Obtém uma planilha pelo nome
   */
  obterPlanilha(nomeAba) {
    try {
      const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
      const sheet = spreadsheet.getSheetByName(nomeAba);
      
      if (!sheet) {
        throw new Error(`Planilha '${nomeAba}' não encontrada`);
      }
      
      return sheet;
    } catch (error) {
      console.error(`Erro ao obter planilha ${nomeAba}:`, error);
      throw error;
    }
  },
  
  /**
   * Obtém todos os dados de uma planilha
   */
  obterDados(nomeAba) {
    try {
      const sheet = this.obterPlanilha(nomeAba);
      
      if (!sheet) {
        console.error(`Planilha ${nomeAba} não encontrada`);
        return [];
      }
      
      const range = sheet.getDataRange();
      
      if (range.getNumRows() <= 1) {
        return [];
      }
      
      const valores = range.getValues();
      
      if (!valores || valores.length === 0) {
        return [];
      }
      
      const cabecalhos = valores[0];
      const dados = valores.slice(1);
      
      return dados.map(linha => {
        try {
          const objeto = {};
          cabecalhos.forEach((cabecalho, index) => {
            objeto[cabecalho] = linha[index] !== undefined ? linha[index] : '';
          });
          return objeto;
        } catch (error) {
          console.error('Erro ao processar linha:', error);
          return null;
        }
      }).filter(item => item && item.ID && item.ID.toString().trim() !== '');
      
    } catch (error) {
      console.error(`Erro ao obter dados de ${nomeAba}:`, error);
      return [];
    }
  },
  
  /**
   * Insere um novo registro
   */
  inserir(nomeAba, dados) {
    try {
      const sheet = this.obterPlanilha(nomeAba);
      const cabecalhos = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      
      // Gerar ID se não fornecido
      if (!dados.ID) {
        dados.ID = Utilities.getUuid();
      }
      
      // Preparar linha para inserção
      const linha = cabecalhos.map(cabecalho => dados[cabecalho] || '');
      
      sheet.appendRow(linha);
      SpreadsheetApp.flush();
      
      console.log(`Registro inserido em ${nomeAba}:`, dados.ID);
      return dados.ID;
      
    } catch (error) {
      console.error(`Erro ao inserir em ${nomeAba}:`, error);
      throw error;
    }
  },
  
  /**
   * Atualiza um registro existente
   */
  atualizar(nomeAba, id, dados) {
    try {
      const sheet = this.obterPlanilha(nomeAba);
      const range = sheet.getDataRange();
      const valores = range.getValues();
      const cabecalhos = valores[0];
      
      // Encontrar linha do registro
      const linhaIndex = valores.findIndex((linha, index) => 
        index > 0 && linha[0] && linha[0].toString() === id.toString()
      );
      
      if (linhaIndex === -1) {
        throw new Error(`Registro com ID ${id} não encontrado em ${nomeAba}`);
      }
      
      // Atualizar dados
      cabecalhos.forEach((cabecalho, colIndex) => {
        if (dados.hasOwnProperty(cabecalho)) {
          sheet.getRange(linhaIndex + 1, colIndex + 1).setValue(dados[cabecalho]);
        }
      });
      
      SpreadsheetApp.flush();
      console.log(`Registro ${id} atualizado em ${nomeAba}`);
      
    } catch (error) {
      console.error(`Erro ao atualizar ${id} em ${nomeAba}:`, error);
      throw error;
    }
  },
  
  /**
   * Busca registros por critério
   */
  buscar(nomeAba, campo, valor) {
    try {
      const dados = this.obterDados(nomeAba);
      return dados.filter(item => 
        item[campo] && item[campo].toString().toLowerCase().includes(valor.toString().toLowerCase())
      );
    } catch (error) {
      console.error(`Erro ao buscar em ${nomeAba}:`, error);
      return [];
    }
  },
  
  /**
   * Obtém um registro por ID
   */
  obterPorId(nomeAba, id) {
    try {
      const dados = this.obterDados(nomeAba);
      const registro = dados.find(item => item.ID && item.ID.toString() === id.toString());
      
      if (!registro) {
        console.warn(`Registro ${id} não encontrado em ${nomeAba}`);
      }
      
      return registro || null;
    } catch (error) {
      console.error(`Erro ao obter ${id} de ${nomeAba}:`, error);
      return null;
    }
  }
};