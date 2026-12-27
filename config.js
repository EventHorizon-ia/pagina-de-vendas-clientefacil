/**
 * CONFIGURAÇÃO CENTRAL DO CLIENTEFÁCIL
 * ---------------------------------------------------------------------------
 * Edite apenas este arquivo antes de publicar a página de vendas.
 * Todos os botões de compra, login, contato, plano e capturas de tela
 * são controlados por aqui.
 */
window.CLIENTEFACIL_CONFIG = {
  // === CHECKOUT KIWIFY ===
  // Cole aqui a URL real do checkout da Kiwify (ex.: "https://pay.kiwify.com.br/SEU_CODIGO")
  checkoutUrl: "",

  // === ACESSO AO SISTEMA ===
  // Cole aqui a URL real de login da plataforma (ex.: "https://app.clientefacil.com.br/login")
  loginUrl: "",

  // === DADOS DO PLANO ===
  plan: {
    name: "ClienteFácil",
    price: "29,90",
    currency: "R$",
    period: "/mês",
    billingNote: "Assinatura mensal recorrente, processada via checkout seguro da Kiwify."
  },

  // === CONTATO E SUPORTE ===
  contact: {
    email: "clientefacil.saas@gmail.com",
    whatsappNumber: "(14) 99184-0826",
    whatsappUrl: "https://wa.me/5514991840826",
    hoursLabel: ""
  },

  // === INFORMAÇÕES COMERCIAIS ===
  // Preencha com os dados reais da empresa responsável pela comercialização (opcional).
  business: {
    name: "ClienteFácil",
    legalName: "", // Razão social (opcional)
    document: ""   // CNPJ (opcional)
  },

  // === CAPTURAS DE TELA REAIS ===
  screenshots: {
    dashboard: {
      src: "assets/screenshots/dashboard.jpg",
      alt: "Tela real do Dashboard do ClienteFácil com guia de primeiros passos, indicadores de clientes ativos, orçamentos, oportunidades, agendamentos e lembretes.",
      label: "Tela real: Dashboard"
    },
    clientes: {
      src: "assets/screenshots/clientes.jpg",
      alt: "Tela real de Clientes do ClienteFácil com busca por nome, e-mail ou telefone, ordenação e ações de visualização, edição e exclusão.",
      label: "Tela real: Clientes"
    },
    orcamentos: {
      src: "assets/screenshots/orcamentos.jpg",
      alt: "Tela real de Orçamentos do ClienteFácil com filtros por status, busca e criação de novas propostas.",
      label: "Tela real: Orçamentos"
    },
    funil: {
      src: "assets/screenshots/funil.jpg",
      alt: "Tela real do Funil de atendimento do ClienteFácil com etapas de negociação e busca de oportunidades.",
      label: "Tela real: Funil"
    },
    agendamentos: {
      src: "assets/screenshots/agendamentos.jpg",
      alt: "Tela real de Agendamentos do ClienteFácil com visualização de calendário mensal, lista e botão de novo agendamento.",
      label: "Tela real: Agendamentos"
    },
    lembretes: {
      src: "assets/screenshots/lembretes.jpg",
      alt: "Tela real de Lembretes do ClienteFácil com filtros de pendentes, concluídos, cancelados e atrasados.",
      label: "Tela real: Lembretes"
    }
  }
};
