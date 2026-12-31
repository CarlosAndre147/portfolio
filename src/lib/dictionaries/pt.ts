import type { Dictionary } from "./types";

export const pt: Dictionary = {
  lang: "pt",
  htmlLang: "pt-BR",
  locale: "pt_BR",
  meta: {
    title: "Carlos André de Almeida | Desenvolvedor Full Stack",
    description:
      "Desenvolvedor full stack em Minas Gerais. Trabalho com TypeScript, NestJS, Next.js e AWS e procuro uma vaga remota ou com mudança.",
  },
  person: {
    name: "Carlos André de Almeida",
    nameLines: ["Carlos André", "de Almeida"],
    jobTitle: "Desenvolvedor Full Stack",
    sentence:
      "Desenvolvo sistemas web há três anos com TypeScript, NestJS e Next.js. Costumo cuidar deles inteiros, do banco de dados até a publicação na AWS.",
    email: "carlosandrealmeida139@gmail.com",
    place: "São João del-Rei, Minas Gerais",
    country: "BR",
    github: "https://github.com/CarlosAndre147",
    linkedin: "https://linkedin.com/in/carlosandre147",
    cv: "/Carlos-Andre-de-Almeida-Curriculo.pdf",
    avatar: "/avatar.webp",
  },
  nav: {
    what: "O que eu faço",
    projects: "Projetos",
    about: "Sobre",
    contact: "Contato",
  },
  abilities: [
    { title: "Interfaces", text: "Sites, painéis e aplicativos em React e Next.js." },
    {
      title: "APIs",
      text: "Regras de negócio, autenticação e dados de vários clientes na mesma base, em NestJS.",
    },
    {
      title: "Integrações e IA",
      text: "WhatsApp, assinatura eletrônica, boletos, servidor MCP e assistente no Amazon Bedrock.",
    },
    {
      title: "Banco de dados",
      text: "Modelagem, consultas e migrações em MySQL e PostgreSQL, incluindo a junção das bases de dois clientes.",
    },
    {
      title: "Nuvem",
      text: "Servidores Linux na AWS, Docker e deploy automático pelo GitHub Actions.",
    },
  ],
  layerNames: ["Interface", "API", "Integrações e IA", "Banco de dados", "Nuvem"],
  projects: [
    {
      id: "vendas",
      slug: "plataforma-vendas",
      title: "Plataforma de vendas",
      titleLines: ["Plataforma", "de vendas"],
      summary:
        "Incorporadoras e imobiliárias vendem imóveis por ela. Faço o sistema desde a primeira versão, da API à infraestrutura na AWS.",
      stack: "NestJS, Next.js, MySQL, AWS",
      context:
        "Uma incorporadora vende as unidades de um prédio junto com várias imobiliárias, e todas precisam ver a mesma informação ao mesmo tempo. Depois da venda ainda vêm o contrato, a assinatura e anos de parcelas.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "Incorporadora, imobiliárias e corretores trabalham no mesmo painel. O comprador acompanha tudo num aplicativo em que também trabalho.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "A API de CRM e vendas roda em instalações separadas do mesmo código. A do financeiro é uma só e abre o banco de cada incorporadora.",
        },
        {
          index: 2,
          tech: "WhatsApp, assinatura, boletos",
          text: "As APIs conversam com a assinatura eletrônica e emitem boletos por cinco bancos, com chave de idempotência para não cobrar duas vezes.",
        },
        {
          index: 3,
          tech: "MySQL",
          text: "Em 2026 juntei as instalações de dois clientes numa só, com um script que copiou 155 dos 161 modelos de dados de um banco para o outro.",
        },
        {
          index: 4,
          tech: "Lightsail e S3",
          text: "Os serviços rodam com pm2 em servidores Linux, com deploy pelo GitHub Actions. No financeiro, o deploy volta sozinho se a versão nova não responder.",
        },
      ],
      decisions: [
        {
          title: "Um banco por incorporadora no financeiro",
          text: "A API do financeiro é uma só. Um middleware lê de qual incorporadora é a requisição e abre a conexão com o banco dela, que fica em cache.",
        },
        {
          title: "Revisar o controle de acesso",
          text: "Em 2026 revisei a API por conta própria. Fechei o acesso a proposta de outra empresa pela URL, um escalonamento de privilégio e rotas sem autenticação.",
        },
        {
          title: "Uma infraestrutura que eu consigo manter",
          text: "Escolhi serviços que consigo operar e documentar sem depender de outra equipe.",
        },
      ],
      today:
        "Está em produção desde a primeira versão, com mais de 200 usuários. Continuo responsável pela manutenção e pelas funcionalidades novas.",
    },
    {
      id: "whats",
      slug: "whatsapp-ia",
      title: "WhatsApp com IA",
      titleLines: ["WhatsApp", "com IA"],
      summary:
        "O corretor manda um áudio ou um texto contando o atendimento e o assistente registra no CRM depois que ele confirma.",
      stack: "WhatsApp, Amazon Bedrock, NestJS",
      context:
        "Corretores passam o dia na rua e deixam para depois a atualização do cadastro. A ideia foi deixar que fizessem isso pelo WhatsApp, que já usam o dia inteiro.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "O que o corretor confirma aparece como atividade no histórico do lead.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "Identifica o corretor pelo telefone, monta uma ficha com o que entendeu e só grava depois da confirmação.",
        },
        {
          index: 2,
          tech: "Amazon Bedrock",
          text: "O Bedrock transcreve o áudio e um modelo extrai o atendimento a registrar no lead.",
        },
      ],
      decisions: [
        {
          title: "Nada é gravado sem confirmação",
          text: "O corretor vê a ficha que o assistente montou, corrige por mensagem se precisar e confirma num botão. O modelo erra às vezes e o cadastro não pode mudar por engano.",
        },
        {
          title: "Aceitar áudio",
          text: "Na rua é mais rápido gravar um áudio do que digitar. Se só aceitasse texto, o corretor continuaria deixando para depois.",
        },
        {
          title: "Medir antes de trocar de modelo",
          text: "Na primeira conferência o modelo acertou 7 de 20 frases reais, porque escolhia entre centenas de tags num prompt só. Dividi a interpretação em duas chamadas e mantive o modelo mais barato.",
        },
      ],
      today: "Está em piloto, com uma lista fechada de usuários.",
    },
    {
      id: "legado",
      slug: "migracao-legado",
      title: "Migração de legado",
      titleLines: ["Migração", "de legado"],
      summary:
        "Reescrevi em NestJS o back-end de um sistema imobiliário antigo em PHP e fiz a API que os sites públicos das imobiliárias usam.",
      stack: "PHP, NestJS, PostgreSQL",
      context:
        "O sistema era em PHP, sem padrão de código, e qualquer alteração demorava e podia quebrar outra parte. A imobiliária também queria um site em que os clientes vissem os imóveis.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "No painel fiz telas de recibos, contratos e aluguéis. O site público de cada imobiliária lê a mesma API.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "As regras saíram do PHP para uma API separada em módulos. Em 2026 fiz dela uma API única para todas as imobiliárias.",
        },
        {
          index: 3,
          tech: "MySQL e PostgreSQL",
          text: "Cada imobiliária tinha o seu banco. Escrevi as cargas que levaram todos para um PostgreSQL só, com modo de simulação antes de gravar.",
        },
        {
          index: 4,
          tech: "Docker, EC2 e S3",
          text: "Montei o deploy em Docker Compose numa EC2, com as imagens geradas pelo GitHub Actions.",
        },
      ],
      decisions: [
        {
          title: "Reescrever em vez de remendar",
          text: "Corrigir o PHP aos poucos só adiaria o problema. Na base nova, mudar alguma coisa deixou de ser arriscado.",
        },
        {
          title: "Painel e site na mesma API",
          text: "O que é cadastrado no painel aparece no site sem sincronização nenhuma.",
        },
      ],
      today: "Dezenas de imobiliárias já usam a versão nova, e as que faltam estão sendo migradas.",
    },
    {
      id: "psico",
      slug: "psicologia-online",
      title: "Psicologia online",
      titleLines: ["Psicologia", "online"],
      summary:
        "Assumi uma plataforma começada por outra equipe, refiz o pagamento e entreguei pacotes de sessões, reembolso e repasse.",
      stack: "Java, Vue.js, PostgreSQL",
      context:
        "O cliente chegou com um projeto começado por outra equipe. O pagamento por PIX deixava sessões pagas sem confirmação, e faltavam regras do negócio, como reembolso e pacotes de sessões.",
      layers: [
        { index: 0, tech: "Vue.js", text: "As telas de agenda, sessão e pagamento." },
        {
          index: 1,
          tech: "Java e Spring Boot",
          text: "Refiz o pagamento, criei a conciliação do PIX e escrevi os testes que a base não tinha.",
        },
        { index: 3, tech: "PostgreSQL", text: "Pacientes, sessões e pagamentos." },
      ],
      decisions: [
        {
          title: "Refatorar antes de criar",
          text: "Reorganizei o que estava pela metade para não construir em cima de uma base instável.",
        },
        {
          title: "Continuar na stack do cliente",
          text: "Aprendi o código e entreguei nele, porque uma reescrita atrasaria o lançamento.",
        },
      ],
      today: "Rodou em produção até o cliente encerrar o contrato com a empresa.",
    },
    {
      id: "skulled",
      slug: "skulled",
      title: "Skulled",
      titleLines: ["Skulled"],
      summary:
        "Um jogo de adivinhar o animal pelo crânio, que criei, publiquei e mantenho sozinho.",
      stack: "Next.js, TypeScript, PostgreSQL",
      context:
        "Queria um projeto em que eu decidisse tudo, do que construir até quando publicar. Escolhi um jogo curto sobre identificar crânios de animais.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "O jogo roda no navegador, no celular e no computador.",
        },
        {
          index: 1,
          tech: "TypeScript",
          text: "Guarda o progresso, a coleção de cartas e o ranking.",
        },
        {
          index: 3,
          tech: "PostgreSQL",
          text: "Espécies, partidas e jogadores.",
        },
        {
          index: 4,
          tech: "skulled.fun",
          text: "Roda numa VPS que eu administro, com Docker Compose, backup contínuo e uma restauração testada toda semana.",
        },
      ],
      decisions: [
        {
          title: "Fazer tudo sozinho",
          text: "Decido o que entra no jogo, escrevo o código, publico e converso com quem joga no Discord.",
        },
        {
          title: "Modos novos sobre os mesmos dados",
          text: "Todos leem a mesma base de espécies, então testar uma mecânica nova não exige dados novos.",
        },
      ],
      today: "Está no ar, com mais de 300 jogadores por mês e uma comunidade no Discord.",
      liveUrl: "https://www.skulled.fun",
    },
  ],
  about: {
    title: "De 2022 até aqui",
    text: "Aprendi a maior parte do que sei mantendo sistemas que já estavam em uso e voltando ao código quando alguma coisa dava errado. Gosto de deixar o código fácil de entender para quem vier depois de mim. Desde meados de 2026 trabalho todos os dias com agentes de código, hoje a partir de especificação e plano escritos, com testes junto do código.",
    years: [
      {
        year: "2022",
        text: "Comecei a estudar programação, no técnico do Senac e na faculdade de Análise e Desenvolvimento de Sistemas.",
      },
      {
        year: "2023",
        text: "Terminei o técnico e, em dezembro, comecei a trabalhar como desenvolvedor na Dataclix.",
      },
      { year: "2024", text: "Terminei a faculdade, já cuidando de sistemas em produção." },
      {
        year: "hoje",
        text: "Sigo na Dataclix, mantenho o Skulled e procuro o próximo time.",
      },
    ],
  },
  contact: {
    title:
      "Procuro uma vaga full stack, remota ou com mudança, e também aceito projetos freelance.",
  },
  ui: {
    skip: "Pular para o conteúdo",
    mainNav: "Navegação principal",
    switchLang: "EN",
    switchLangLabel: "Read in English",
    toggleTheme: "Trocar entre tema claro e escuro",
    back: "Voltar",
    openCase: "Ver como foi feito",
    play: "Jogar",
    systemsTitle: "O que cada sistema usa",
    systemsAlso: "Também trabalho com React, Node.js, Prisma, Go e Linux.",
    today: "Hoje",
    nextProject: "Próximo projeto",
    resume: "Currículo",
    copyEmail: "Copiar meu e-mail",
    emailCopied: "E-mail copiado",
    openForm: "Prefiro escrever por aqui",
    formName: "Nome",
    formEmail: "E-mail",
    formMessage: "Mensagem",
    formSend: "Enviar mensagem",
    formSending: "Enviando",
    formSent: "Mensagem enviada",
    formError: "A mensagem não foi enviada. Tente de novo ou use o e-mail acima.",
    formNoConfig: "O formulário está fora do ar. Escreva para o e-mail acima.",
    notFoundTitle: "Esta página não existe",
    notFoundLink: "Ir para a página inicial",
  },
};
