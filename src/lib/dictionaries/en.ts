import type { Dictionary } from "./types";

export const en: Dictionary = {
  lang: "en",
  htmlLang: "en",
  locale: "en_US",
  meta: {
    title: "Carlos André de Almeida | Full Stack Developer",
    description:
      "Full stack developer based in Brazil. I work with TypeScript, NestJS, Next.js and AWS, and I'm looking for a remote role or one with relocation.",
  },
  person: {
    name: "Carlos André de Almeida",
    nameLines: ["Carlos André", "de Almeida"],
    jobTitle: "Full Stack Developer",
    sentence:
      "I've spent three years building web systems with TypeScript, NestJS and Next.js. I usually look after the whole thing, from the database to the release on AWS.",
    email: "carlosandrealmeida139@gmail.com",
    place: "São João del-Rei, Brazil",
    country: "BR",
    github: "https://github.com/CarlosAndre147",
    linkedin: "https://linkedin.com/in/carlosandre147",
    cv: "/cv_carlos_andre.pdf",
    avatar: "/avatar.webp",
  },
  nav: {
    what: "What I do",
    projects: "Projects",
    about: "About",
    contact: "Contact",
  },
  abilities: [
    { title: "Interfaces", text: "Websites, dashboards and apps in React and Next.js." },
    {
      title: "APIs",
      text: "Business rules, authentication and many clients' data in one database, with NestJS.",
    },
    {
      title: "Integrations and AI",
      text: "WhatsApp, e-signatures, payment slips and assistants on AWS Bedrock.",
    },
    {
      title: "Databases",
      text: "Modeling, queries and migrations in MySQL, PostgreSQL and MongoDB.",
    },
    {
      title: "Cloud",
      text: "Linux servers on AWS, Docker and automatic deploys with GitHub Actions.",
    },
  ],
  layerNames: ["Interface", "API", "Integrations and AI", "Database", "Cloud"],
  projects: [
    {
      id: "vendas",
      slug: "plataforma-vendas",
      title: "Sales platform",
      titleLines: ["Sales", "platform"],
      summary:
        "Property developers and real estate agencies sell homes through it. I've built it since the first version, from the API to the AWS infrastructure.",
      stack: "NestJS, Next.js, MySQL, AWS",
      context:
        "A property developer sells the units in a building together with several agencies, and all of them need to see the same information at the same time. After the sale come the contract, the signature and years of instalments.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "Developers, agencies and brokers work in the same panel. Buyers follow everything in an app I also built.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "A single API serves every property developer, with each one's data isolated.",
        },
        {
          index: 2,
          tech: "WhatsApp, e-signature, billing",
          text: "The API talks to the e-signature service and issues the payment slips.",
        },
        {
          index: 3,
          tech: "MySQL on RDS",
          text: "I separated each company's data in the database from the first version.",
        },
        {
          index: 4,
          tech: "EC2, S3 and Docker",
          text: "The services run in containers, deployed through GitHub Actions. I look after this part too.",
        },
      ],
      decisions: [
        {
          title: "Isolating the data from day one",
          text: "Several companies share the same database. I split their data in the database and in the API in the first version, instead of leaving it to the interface.",
        },
        {
          title: "Reviewing the API's security",
          text: "I went through authentication, isolation between clients, secrets and CORS, and fixed what I found.",
        },
        {
          title: "Infrastructure I can run myself",
          text: "I chose services I can operate and document without depending on another team.",
        },
      ],
      today:
        "It has been in production since the first version. I'm still responsible for maintenance and new features.",
    },
    {
      id: "whats",
      slug: "whatsapp-ia",
      title: "WhatsApp with AI",
      titleLines: ["WhatsApp", "with AI"],
      summary:
        "A broker sends a voice note or a photo and the assistant updates the customer's record in the CRM.",
      stack: "WhatsApp Business API, AWS Bedrock, NestJS",
      context:
        "Brokers spend the day out and keep putting off updating records. The idea was to let them do it over WhatsApp, which they already use all day.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "Conversations show up in the CRM next to the customer's record.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "Receives the WhatsApp events, applies the change and logs it in the history.",
        },
        {
          index: 2,
          tech: "Meta's API and AWS Bedrock",
          text: "The model transcribes the audio, reads the image and turns the request into a change to the record.",
        },
      ],
      decisions: [
        {
          title: "Using the official API",
          text: "It takes more work at the start than automating the app, but it's the route Meta allows and it doesn't break when the app changes.",
        },
        {
          title: "Taking voice notes and photos",
          text: "When you're out, recording a voice note is quicker than typing. If it only took text, brokers would keep putting it off.",
        },
      ],
      today: "It's in use, and brokers update records by sending a message.",
    },
    {
      id: "legado",
      slug: "migracao-legado",
      title: "Legacy migration",
      titleLines: ["Legacy", "migration"],
      summary:
        "I rewrote an old PHP real estate system in NestJS and Next.js and built a public website on the same API.",
      stack: "PHP, NestJS, Next.js",
      context:
        "The system was written in PHP with no code standards, and every change was slow and could break something else. The agency also wanted a website where customers could see the listings.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "I rewrote the internal panel and built the public website for browsing listings.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "The rules moved out of PHP into an API split into modules and covered by tests.",
        },
      ],
      decisions: [
        {
          title: "Rewriting instead of patching",
          text: "Fixing the PHP bit by bit would only have put the problem off. In the new codebase, changing things is no longer risky.",
        },
        {
          title: "Panel and website on the same API",
          text: "Whatever goes into the panel shows up on the website with no syncing at all.",
        },
      ],
      today: "The old system has been switched off and the agency works in the new one.",
    },
    {
      id: "psico",
      slug: "psicologia-online",
      title: "Online therapy",
      titleLines: ["Online", "therapy"],
      summary:
        "I took over a half-built project, refactored what was there and delivered scheduling, sessions and payments.",
      stack: "Java, Vue.js, PostgreSQL",
      context:
        "The client came with a project another team had started. Core parts like scheduling and payments were missing, and what existed needed reorganising before it could go to production.",
      layers: [
        { index: 0, tech: "Vue.js", text: "The scheduling, session and payment screens." },
        {
          index: 1,
          tech: "Java",
          text: "I refactored the API and added scheduling, payments and reports.",
        },
        { index: 3, tech: "PostgreSQL", text: "Patients, sessions and payments." },
      ],
      decisions: [
        {
          title: "Refactoring before new features",
          text: "I reorganised what was half-built so I wouldn't be building on an unstable base.",
        },
        {
          title: "Staying on the client's stack",
          text: "I learned the codebase and delivered in it, because a rewrite would have delayed the launch.",
        },
      ],
      today: "The platform went into production and has been stable since.",
    },
    {
      id: "skulled",
      slug: "skulled",
      title: "Skulled",
      titleLines: ["Skulled"],
      summary:
        "A game about guessing the animal from its skull, which I created, shipped and maintain on my own.",
      stack: "Next.js, TypeScript, Supabase",
      context:
        "I wanted a project where I made every call, from what to build to when to ship it. I picked a short game about identifying animal skulls.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "The game runs in the browser, on phones and desktops.",
        },
        {
          index: 1,
          tech: "TypeScript",
          text: "Stores progress, the card collection and the leaderboard.",
        },
        {
          index: 3,
          tech: "PostgreSQL on Supabase",
          text: "Species, games and players.",
        },
        { index: 4, tech: "skulled.fun", text: "I ship and maintain it on my own." },
      ],
      decisions: [
        {
          title: "Doing it all myself",
          text: "I decide what goes into the game, write the code, ship it and talk to players on Discord.",
        },
        {
          title: "New modes on the same data",
          text: "Every mode reads the same species database, so trying a new mechanic doesn't need new data.",
        },
      ],
      today: "It's live and has a community on Discord.",
      liveUrl: "https://www.skulled.fun",
    },
  ],
  about: {
    title: "From 2022 to now",
    text: "Most of what I know I learned by maintaining systems that were already in use and going back to the code when something went wrong. I like leaving code easy to follow for whoever comes after me.",
    years: [
      {
        year: "2022",
        text: "I started studying programming, with an IT technician course at Senac and a degree in Systems Analysis and Development.",
      },
      {
        year: "2023",
        text: "I finished the technician course and, in December, started working as a developer at Dataclix.",
      },
      { year: "2024", text: "I finished my degree while already looking after systems in production." },
      {
        year: "now",
        text: "I'm still at Dataclix, I maintain Skulled and I'm looking for my next team.",
      },
    ],
  },
  contact: {
    title:
      "I'm looking for a full stack role, remote or with relocation, and I also take on freelance work.",
  },
  ui: {
    skip: "Skip to content",
    mainNav: "Main navigation",
    switchLang: "PT",
    switchLangLabel: "Ler em português",
    toggleTheme: "Switch between light and dark theme",
    home: "Home page",
    back: "Back",
    openCase: "See how I built it",
    play: "Play",
    systemsTitle: "What each system runs on",
    systemsAlso: "I also work with React, Node.js, Prisma, MongoDB and Linux.",
    today: "Now",
    nextProject: "Next project",
    resume: "Résumé",
    copyEmail: "Copy my email",
    emailCopied: "Email copied",
    openForm: "I'd rather write here",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formSend: "Send message",
    formSending: "Sending",
    formSent: "Message sent",
    formError: "The message didn't go through. Try again or use the email above.",
    formNoConfig: "The form is down. Please write to the email above.",
    notFoundTitle: "This page doesn't exist",
    notFoundLink: "Go to the home page",
  },
};
