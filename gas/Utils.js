/**
 * Utilitários - Funções auxiliares e helpers
 */

const Utils = {
  
  /**
   * Formata data para exibição
   */
  formatarData(data, formato = 'dd/MM/yyyy') {
    try {
      if (!data) return '';
      
      const d = new Date(data);
      if (isNaN(d.getTime())) return '';
      
      const dia = String(d.getDate()).padStart(2, '0');
      const mes = String(d.getMonth() + 1).padStart(2, '0');
      const ano = d.getFullYear();
      const hora = String(d.getHours()).padStart(2, '0');
      const minuto = String(d.getMinutes()).padStart(2, '0');
      
      switch (formato) {
        case 'dd/MM/yyyy':
          return `${dia}/${mes}/${ano}`;
        case 'dd/MM/yyyy HH:mm':
          return `${dia}/${mes}/${ano} ${hora}:${minuto}`;
        case 'yyyy-MM-dd':
          return `${ano}-${mes}-${dia}`;
        default:
          return d.toLocaleDateString('pt-BR');
      }
    } catch (error) {
      console.error('Erro ao formatar data:', error);
      return '';
    }
  },
  
  /**
   * Formata valor monetário
   */
  formatarMoeda(valor, simbolo = 'R$') {
    try {
      const numero = parseFloat(valor) || 0;
      return `${simbolo} ${numero.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}`;
    } catch (error) {
      console.error('Erro ao formatar moeda:', error);
      return `${simbolo} 0,00`;
    }
  },
  
  /**
   * Valida email
   */
  validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  },
  
  /**
   * Valida WhatsApp (formato brasileiro)
   */
  validarWhatsApp(whatsapp) {
    // Remove caracteres especiais
    const numero = whatsapp.replace(/\D/g, '');
    
    // Verifica se tem 11 dígitos (celular brasileiro)
    return numero.length === 11 && numero.startsWith('11');
  },
  
  /**
   * Formata WhatsApp para exibição
   */
  formatarWhatsApp(whatsapp) {
    try {
      const numero = whatsapp.replace(/\D/g, '');
      
      if (numero.length === 11) {
        return `(${numero.substring(0, 2)}) ${numero.substring(2, 7)}-${numero.substring(7)}`;
      }
      
      return whatsapp;
    } catch (error) {
      return whatsapp;
    }
  },
  
  /**
   * Gera ID único
   */
  gerarId() {
    return Utilities.getUuid();
  },
  
  /**
   * Sanitiza string para evitar problemas
   */
  sanitizarString(str) {
    try {
      if (!str) return '';
      
      return str.toString()
        .trim()
        .replace(/[<>]/g, '')
        .substring(0, 500); // Limitar tamanho
    } catch (error) {
      return '';
    }
  },
  
  /**
   * Verifica se valor é número válido
   */
  isNumeroValido(valor) {
    return !isNaN(parseFloat(valor)) && isFinite(valor);
  },
  
  /**
   * Capitaliza primeira letra
   */
  capitalizar(str) {
    try {
      if (!str) return '';
      return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    } catch (error) {
      return str;
    }
  },
  
  /**
   * Remove acentos de string
   */
  removerAcentos(str) {
    try {
      return str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    } catch (error) {
      return str;
    }
  },
  
  /**
   * Converte string para slug
   */
  criarSlug(str) {
    try {
      return this.removerAcentos(str)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    } catch (error) {
      return str;
    }
  },
  
  /**
   * Log com timestamp
   */
  log(mensagem, dados = null) {
    const timestamp = this.formatarData(new Date(), 'dd/MM/yyyy HH:mm');
    console.log(`[${timestamp}] ${mensagem}`, dados || '');
  },
  
  /**
   * Trata erros de forma padronizada
   */
  tratarErro(erro, contexto = '') {
    const mensagem = `${contexto ? contexto + ': ' : ''}${erro.message || erro}`;
    console.error(mensagem, erro);
    
    return {
      success: false,
      error: mensagem,
      timestamp: new Date()
    };
  },
  
  /**
   * Valida dados obrigatórios
   */
  validarCamposObrigatorios(dados, campos) {
    const camposFaltando = [];
    
    campos.forEach(campo => {
      if (!dados[campo] || dados[campo].toString().trim() === '') {
        camposFaltando.push(campo);
      }
    });
    
    if (camposFaltando.length > 0) {
      throw new Error(`Campos obrigatórios não preenchidos: ${camposFaltando.join(', ')}`);
    }
    
    return true;
  },
  
  /**
   * Limita string por tamanho
   */
  limitarTexto(texto, limite = 100, sufixo = '...') {
    try {
      if (!texto) return '';
      
      const str = texto.toString();
      return str.length > limite ? str.substring(0, limite) + sufixo : str;
    } catch (error) {
      return texto;
    }
  },
  
  /**
   * Calcula diferença entre datas em dias
   */
  diferencaDias(data1, data2) {
    try {
      const d1 = new Date(data1);
      const d2 = new Date(data2);
      const diffTime = Math.abs(d2 - d1);
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    } catch (error) {
      return 0;
    }
  }
};