/**
 * Sistema de Rifas Digital - Arquivo Principal
 * Responsável pelo roteamento e configuração inicial
 */

// Configurações do sistema
const CONFIG = {
  SPREADSHEET_ID: '1KK3lZ1bJLjsbqNJ-HIdAz51WuWdcWvBxCNU95Ia8czE', // Insira o ID da sua planilha aqui
  DRIVE_FOLDER_ID: '17XHiVuwSGxL7Kbzge4HrZezEZnVb_E3y', // Insira o ID da pasta do Drive aqui
  APP_NAME: 'Sistema de Rifas Digital',
  VERSION: '1.0.0'
};

/**
 * Função principal para servir o webapp
 */
function doGet(e) {
  try {
    const page = e.parameter.page || 'index';
    
    // Log de acesso
    console.log(`Acesso à página: ${page} - IP: ${e.parameter.ip || 'N/A'}`);
    
    switch(page) {
      case 'admin':
        return HtmlService.createTemplateFromFile('Admin')
          .evaluate()
          .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
          .setTitle('Painel Administrativo - Sistema de Rifas');
          
      default:
        return HtmlService.createTemplateFromFile('Index')
          .evaluate()
          .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
          .setTitle('Sistema de Rifas Digital');
    }
  } catch (error) {
    console.error('Erro no doGet:', error);
    return criarPaginaErro('Erro interno do sistema');
  }
}

/**
 * Função para processar requisições POST
 */
function doPost(e) {
  try {
    const action = e.parameter.action;
    const data = JSON.parse(e.parameter.data || '{}');
    
    console.log(`Ação POST: ${action}`, data);
    
    switch(action) {
      case 'comprarNumero':
        return JSON.stringify(PagamentoService.processarCompra(data));
        
      case 'uploadComprovante':
        return JSON.stringify(PagamentoService.processarUpload(e));
        
      case 'confirmarPagamento':
        return JSON.stringify(AdminService.confirmarPagamento(data));
        
      default:
        throw new Error('Ação não reconhecida');
    }
  } catch (error) {
    console.error('Erro no doPost:', error);
    return JSON.stringify({ success: false, error: error.message });
  }
}

/**
 * Inclui arquivos HTML/CSS/JS
 */
function include(filename) {
  try {
    return HtmlService.createHtmlOutputFromFile(filename).getContent();
  } catch (error) {
    console.error(`Erro ao incluir arquivo ${filename}:`, error);
    return `<!-- Erro ao incluir ${filename} -->`;
  }
}

/**
 * Inicializa o sistema - Execute uma vez após o deploy
 */
function inicializarSistema() {
  try {
    console.log('Iniciando configuração do sistema...');
    
    if (!CONFIG.SPREADSHEET_ID) {
      throw new Error('Configure o SPREADSHEET_ID em CONFIG');
    }
    
    // Inicializar planilhas
    DatabaseService.inicializarPlanilhas();
    
    // Criar usuário admin padrão
    AdminService.criarUsuarioAdmin({
      email: Session.getActiveUser().getEmail(),
      nome: 'Administrador',
      tipo: 'admin'
    });
    
    console.log('Sistema inicializado com sucesso!');
    return { success: true, message: 'Sistema inicializado com sucesso!' };
    
  } catch (error) {
    console.error('Erro na inicialização:', error);
    throw new Error(`Falha na inicialização: ${error.message}`);
  }
}

/**
 * Cria página de erro
 */
function criarPaginaErro(mensagem) {
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Erro - Sistema de Rifas</title>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
          .error { color: #dc3545; font-size: 18px; }
        </style>
      </head>
      <body>
        <h1>Oops! Algo deu errado</h1>
        <div class="error">${mensagem}</div>
        <p><a href="/">Voltar ao início</a></p>
      </body>
    </html>
  `;
  
  return HtmlService.createHtmlOutput(html);
}

/**
 * Função de teste - para verificar se o sistema está funcionando
 */
function testarSistema() {
  try {
    console.log('Testando configurações...');
    
    // Testa acesso à planilha
    if (CONFIG.SPREADSHEET_ID) {
      const sheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
      console.log('Planilha acessível:', sheet.getName());
    }
    
    // Testa acesso ao Drive
    if (CONFIG.DRIVE_FOLDER_ID) {
      const folder = DriveApp.getFolderById(CONFIG.DRIVE_FOLDER_ID);
      console.log('Pasta acessível:', folder.getName());
    }
    
    return { success: true, message: 'Todos os testes passaram!' };
    
  } catch (error) {
    console.error('Erro no teste:', error);
    return { success: false, error: error.message };
  }
}