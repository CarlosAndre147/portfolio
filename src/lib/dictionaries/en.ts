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
    cv: "/Carlos-Andre-de-Almeida-Resume.pdf",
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
      text: "WhatsApp, e-signatures, payment slips, an MCP server and an assistant on Amazon Bedrock.",
    },
    {
      title: "Databases",
      text: "Modeling, queries and migrations in MySQL and PostgreSQL, including merging two clients' databases.",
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
          text: "Developers, agencies and brokers work in the same panel. Buyers follow everything in an app I also work on.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "The CRM and sales API runs as separate installations of the same code. The finance API is a single one and opens each developer's database.",
        },
        {
          index: 2,
          tech: "WhatsApp, e-signature, billing",
          text: "The APIs talk to the e-signature service and issue payment slips through five banks, with an idempotency key so nobody is billed twice.",
        },
        {
          index: 3,
          tech: "MySQL",
          text: "In 2026 I merged two clients' installations into one, with a script that copied 155 of the 161 data models from one database to the other.",
        },
        {
          index: 4,
          tech: "Lightsail and S3",
          text: "The services run with pm2 on Linux servers, deployed through GitHub Actions. On the finance side, a deploy rolls back by itself if the new version doesn't respond.",
        },
      ],
      decisions: [
        {
          title: "One database per developer in finance",
          text: "The finance API is a single one. A middleware reads which property developer the request belongs to and opens the connection to its database, which stays cached.",
        },
        {
          title: "Reviewing access control",
          text: "In 2026 I reviewed the API on my own initiative. I closed access to another company's proposal through the URL, a privilege escalation and routes with no authentication.",
        },
        {
          title: "Infrastructure I can run myself",
          text: "I chose services I can operate and document without depending on another team.",
        },
      ],
      today:
        "It has been in production since the first version, with more than 200 users. I'm still responsible for maintenance and new features.",
    },
    {
      id: "whats",
      slug: "whatsapp-ia",
      title: "WhatsApp with AI",
      titleLines: ["WhatsApp", "with AI"],
      summary:
        "A broker sends a voice note or a text about a meeting, and the assistant logs it in the CRM once the broker confirms.",
      stack: "WhatsApp, Amazon Bedrock, NestJS",
      context:
        "Brokers spend the day out and keep putting off updating records. The idea was to let them do it over WhatsApp, which they already use all day.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "What the broker confirms shows up as an activity in the lead's history.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "Identifies the broker by phone number, builds a summary of what it understood and only saves after the confirmation.",
        },
        {
          index: 2,
          tech: "Amazon Bedrock",
          text: "Bedrock transcribes the audio and a model extracts the meeting to log on the lead.",
        },
      ],
      decisions: [
        {
          title: "Nothing is saved without confirmation",
          text: "The broker sees the summary the assistant built, corrects it by message if needed and confirms with a button. The model gets things wrong sometimes, and a record can't change by mistake.",
        },
        {
          title: "Taking voice notes",
          text: "When you're out, recording a voice note is quicker than typing. If it only took text, brokers would keep putting it off.",
        },
        {
          title: "Measuring before changing models",
          text: "In the first check the model got 7 of 20 real messages right, because it was choosing among hundreds of tags in a single prompt. I split the interpretation into two calls and kept the cheaper model.",
        },
      ],
      today: "It's in pilot, with a closed list of users.",
    },
    {
      id: "legado",
      slug: "migracao-legado",
      title: "Legacy migration",
      titleLines: ["Legacy", "migration"],
      summary:
        "I rewrote the back end of an old PHP real estate system in NestJS and built the API that the agencies' public websites use.",
      stack: "PHP, NestJS, PostgreSQL",
      context:
        "The system was written in PHP with no code standards, and every change was slow and could break something else. The agency also wanted a website where customers could see the listings.",
      layers: [
        {
          index: 0,
          tech: "Next.js",
          text: "In the panel I built screens for receipts, contracts and rentals. Each agency's public website reads the same API.",
        },
        {
          index: 1,
          tech: "NestJS",
          text: "The rules moved out of PHP into an API split into modules. In 2026 I turned it into a single API for every agency.",
        },
        {
          index: 3,
          tech: "MySQL and PostgreSQL",
          text: "Each agency had its own database. I wrote the loaders that moved all of them into a single PostgreSQL, with a dry-run mode before writing.",
        },
        {
          index: 4,
          tech: "Docker, EC2 and S3",
          text: "I set up the deployment on Docker Compose on EC2, with images built by GitHub Actions.",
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
      today:
        "Agencies already run on the new version, and the remaining ones are being moved over.",
    },
    {
      id: "psico",
      slug: "psicologia-online",
      title: "Online therapy",
      titleLines: ["Online", "therapy"],
      summary:
        "I took over a platform another team had started, rebuilt the payments and delivered session packages, refunds and payouts.",
      stack: "Java, Vue.js, PostgreSQL",
      context:
        "The client came with a project another team had started. Payments by PIX, Brazil's instant transfer, left paid sessions unconfirmed, and business rules such as refunds and session packages were missing.",
      layers: [
        { index: 0, tech: "Vue.js", text: "The scheduling, session and payment screens." },
        {
          index: 1,
          tech: "Java and Spring Boot",
          text: "I rebuilt the payments, wrote the PIX reconciliation and added the tests the codebase didn't have.",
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
      today: "It ran in production until the client ended the contract with the company.",
    },
    {
      id: "skulled",
      slug: "skulled",
      title: "Skulled",
      titleLines: ["Skulled"],
      summary:
        "A game about guessing the animal from its skull, which I created, shipped and maintain on my own.",
      stack: "Next.js, TypeScript, PostgreSQL",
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
          tech: "PostgreSQL",
          text: "Species, games and players.",
        },
        {
          index: 4,
          tech: "skulled.fun",
          text: "It runs on a VPS I manage, with Docker Compose, continuous backups and a restore tested every week.",
        },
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
      today: "It's live, with more than 300 players a month and a community on Discord.",
      liveUrl: "https://www.skulled.fun",
    },
  ],
  about: {
    title: "From 2022 to now",
    text: "Most of what I know I learned by maintaining systems that were already in use and going back to the code when something went wrong. I like leaving code easy to follow for whoever comes after me. Since mid-2026 I've worked with coding agents every day, now from a written spec and plan, with tests next to the code.",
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
    back: "Back",
    openCase: "See how I built it",
    play: "Play",
    systemsTitle: "What each system runs on",
    systemsAlso: "I also work with React, Node.js, Prisma, Go and Linux.",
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
