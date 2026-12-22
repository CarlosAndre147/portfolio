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
    cv: "/carlos_andre_cv.pdf",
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
      text: "WhatsApp, assinatura eletrônica, boletos e assistentes no AWS Bedrock.",
    },
    {
      title: "Banco de dados",
      text: "Modelagem, consultas e migrações em MySQL, PostgreSQL e MongoDB.",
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
          text: "Incorporadora, imobiliárias e corretores trabalham no mesmo painel. O comprador acompanha tudo num aplicativo que também fiz.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "Uma única API atende todas as incorporadoras, com os dados de cada uma isolados.",
        },
        {
          index: 2,
          tech: "WhatsApp, assinatura, boletos",
          text: "A API conversa com a assinatura eletrônica e com a emissão de boletos.",
        },
        {
          index: 3,
          tech: "MySQL no RDS",
          text: "Separei os dados de cada empresa no banco desde a primeira versão.",
        },
        {
          index: 4,
          tech: "EC2, S3 e Docker",
          text: "Os serviços sobem em containers, com deploy pelo GitHub Actions. Essa parte também fica comigo.",
        },
      ],
      decisions: [
        {
          title: "Isolar os dados desde o começo",
          text: "Várias empresas usam a mesma base. Fiz a separação no banco e na API já na primeira versão, em vez de deixar isso para a interface.",
        },
        {
          title: "Revisar a segurança da API",
          text: "Passei por autenticação, isolamento entre clientes, segredos e CORS, e corrigi o que encontrei.",
        },
        {
          title: "Uma infraestrutura que eu consigo manter",
          text: "Escolhi serviços que consigo operar e documentar sem depender de outra equipe.",
        },
      ],
      today:
        "Está em produção desde a primeira versão. Continuo responsável pela manutenção e pelas funcionalidades novas.",
    },
    {
      id: "whats",
      slug: "whatsapp-ia",
      title: "WhatsApp com IA",
      titleLines: ["WhatsApp", "com IA"],
      summary:
        "O corretor manda um áudio ou uma foto e o assistente atualiza o cadastro do cliente no CRM.",
      stack: "WhatsApp Business API, AWS Bedrock, NestJS",
      context:
        "Corretores passam o dia na rua e deixam para depois a atualização do cadastro. A ideia foi deixar que fizessem isso pelo WhatsApp, que já usam o dia inteiro.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "As conversas aparecem no CRM ao lado do cadastro do cliente.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "Recebe os eventos do WhatsApp, aplica a alteração e registra no histórico.",
        },
        {
          index: 2,
          tech: "API da Meta e AWS Bedrock",
          text: "O modelo transcreve o áudio, lê a imagem e transforma o pedido numa alteração no cadastro.",
        },
      ],
      decisions: [
        {
          title: "Usar a API oficial",
          text: "Dá mais trabalho no começo do que automatizar o aplicativo, mas é o caminho que a Meta permite e não quebra quando o aplicativo muda.",
        },
        {
          title: "Aceitar áudio e foto",
          text: "Na rua é mais rápido gravar um áudio do que digitar. Se só aceitasse texto, o corretor continuaria deixando para depois.",
        },
      ],
      today: "Está em uso, e o corretor atualiza o cadastro mandando uma mensagem.",
    },
    {
      id: "legado",
      slug: "migracao-legado",
      title: "Migração de legado",
      titleLines: ["Migração", "de legado"],
      summary:
        "Reescrevi em NestJS e Next.js um sistema imobiliário antigo em PHP e liguei um site público à mesma API.",
      stack: "PHP, NestJS, Next.js",
      context:
        "O sistema era em PHP, sem padrão de código, e qualquer alteração demorava e podia quebrar outra parte. A imobiliária também queria um site em que os clientes vissem os imóveis.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "Reescrevi o painel interno e criei o site público de busca de imóveis.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "As regras saíram do PHP para uma API separada em módulos e com testes.",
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
      today: "O sistema antigo foi desligado e a imobiliária trabalha no novo.",
    },
    {
      id: "psico",
      slug: "psicologia-online",
      title: "Psicologia online",
      titleLines: ["Psicologia", "online"],
      summary:
        "Peguei o projeto pela metade, refatorei o que existia e entreguei agenda, sessões e pagamentos.",
      stack: "Java, Vue.js, PostgreSQL",
      context:
        "O cliente chegou com um projeto começado por outra equipe. Faltavam partes centrais, como a agenda e os pagamentos, e o que existia precisava ser reorganizado antes de ir para produção.",
      layers: [
        { index: 0, tech: "Vue.js", text: "As telas de agenda, sessão e pagamento." },
        {
          index: 1,
          tech: "Java",
          text: "Refatorei a API e implementei agendamento, pagamentos e relatórios.",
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
      today: "A plataforma entrou em produção e segue estável.",
    },
    {
      id: "skulled",
      slug: "skulled",
      title: "Skulled",
      titleLines: ["Skulled"],
      summary:
        "Um jogo de adivinhar o animal pelo crânio, que criei, publiquei e mantenho sozinho.",
      stack: "Next.js, TypeScript, Supabase",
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
          tech: "PostgreSQL no Supabase",
          text: "Espécies, partidas e jogadores.",
        },
        { index: 4, tech: "skulled.fun", text: "Publico e mantenho sozinho." },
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
      today: "Está no ar e tem uma comunidade no Discord.",
      liveUrl: "https://www.skulled.fun",
    },
  ],
  about: {
    title: "De 2022 até aqui",
    text: "Aprendi a maior parte do que sei mantendo sistemas que já estavam em uso e voltando ao código quando alguma coisa dava errado. Gosto de deixar o código fácil de entender para quem vier depois de mim.",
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
    home: "Página inicial",
    back: "Voltar",
    openCase: "Ver como foi feito",
    play: "Jogar",
    systemsTitle: "O que cada sistema usa",
    systemsAlso: "Também trabalho com React, Node.js, Prisma, MongoDB e Linux.",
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
