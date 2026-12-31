import type { Opening, WallKind } from "./plan";
import type { Lang, SystemId } from "./systems";

/* The drawing of each page, in the language of the floor plan. Rooms are the steps, openings
   are where the data passes, a door with its leaf is a check, and the blue line is the path.
   Every drawing is 360 units wide, which is close to its real size on a phone. */

export const DRAWING_WIDTH = 360;

/** Text in both languages. A bar breaks the line. */
export type Label = Record<Lang, string>;

interface Room {
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: WallKind;
}

interface Flow {
  points: [number, number][];
  /** A path that may not happen, or that comes later. */
  dashed?: boolean;
  /** Without the arrow, when another line continues it. */
  open?: boolean;
}

interface Text {
  x: number;
  y: number;
  name?: Label;
  note?: Label;
  anchor?: "end" | "middle";
}

/** Someone waiting in line. The filled one is who stays with the lead. */
interface Person {
  x: number;
  y: number;
  chosen?: boolean;
}

export interface Drawing {
  height: number;
  rooms: Room[];
  openings: Opening[];
  /** Doors with a leaf, for the steps that only let some through. */
  checks?: (Opening & { hinge: "start" | "end"; opens: 1 | -1 })[];
  flows: Flow[];
  people?: Person[];
  texts: Text[];
}

const same = (text: string): Label => ({ pt: text, en: text });
const down = (x: number, y: number, length = 34): Opening => ({
  x: x - length / 2,
  y,
  axis: "h",
  length,
});

export const drawings: Record<SystemId, Drawing> = {
  sales: {
    height: 566,
    rooms: [
      { x: 4, y: 4, w: 352, h: 82 },
      { x: 4, y: 86, w: 352, h: 176 },
      { x: 4, y: 262, w: 352, h: 70 },
      { x: 4, y: 332, w: 352, h: 70 },
      { x: 4, y: 402, w: 352, h: 92 },
    ],
    openings: [down(40, 4), down(40, 86), down(180, 262), down(180, 332), down(180, 402), down(180, 494)],
    flows: [
      { points: [[40, 0], [40, 218], [86, 218]] },
      { points: [[114, 218], [166, 218]] },
      { points: [[194, 218], [246, 218]], dashed: true },
      { points: [[180, 232], [180, 540]] },
    ],
    people: [{ x: 100, y: 218 }, { x: 180, y: 218, chosen: true }, { x: 260, y: 218 }],
    texts: [
      { x: 68, y: 40, name: same("Lead"), note: { pt: "de um anúncio ou do site", en: "from an ad or the website" } },
      {
        x: 68,
        y: 122,
        name: { pt: "Roleta", en: "Queue" },
        note: {
          pt: "o corretor da vez aceita|ou passa para o próximo",
          en: "the next agent accepts it|or it goes to another one",
        },
      },
      { x: 24, y: 303, name: { pt: "Reserva", en: "Reservation" } },
      { x: 24, y: 373, name: { pt: "Proposta", en: "Proposal" } },
      {
        x: 206,
        y: 438,
        name: { pt: "Contrato", en: "Contract" },
        note: { pt: "com assinatura|eletrônica", en: "signed|electronically" },
      },
      { x: 206, y: 536, name: { pt: "Financeiro", en: "Finance" } },
    ],
  },

  finance: {
    height: 540,
    rooms: [
      { x: 4, y: 52, w: 352, h: 84 },
      { x: 4, y: 136, w: 176, h: 128 },
      { x: 180, y: 136, w: 176, h: 128 },
      { x: 4, y: 264, w: 352, h: 86 },
      { x: 4, y: 350, w: 352, h: 110 },
    ],
    openings: [down(40, 52), down(40, 136), down(320, 136), down(40, 264), down(320, 264), down(40, 460)],
    checks: [{ x: 22, y: 350, axis: "h", length: 36, hinge: "end", opens: 1 }],
    flows: [
      { points: [[40, 8], [40, 306]] },
      { points: [[40, 112], [320, 112], [320, 306]] },
      { points: [[40, 520], [40, 330]] },
    ],
    texts: [
      { x: 68, y: 26, name: { pt: "Pedido de boleto com chave", en: "Request with a key" } },
      { x: 68, y: 90, name: { pt: "A chave já foi usada?", en: "Was the key used?" } },
      {
        x: 64,
        y: 176,
        name: { pt: "Não", en: "No" },
        note: { pt: "o banco|emite o|boleto", en: "the bank|issues a|boleto" },
      },
      {
        x: 296,
        y: 176,
        anchor: "end",
        name: { pt: "Sim", en: "Yes" },
        note: { pt: "volta o|boleto que|já existe", en: "the first|boleto is|returned" },
      },
      { x: 180, y: 312, anchor: "middle", name: { pt: "Cobrança", en: "Charge" } },
      {
        x: 78,
        y: 388,
        name: { pt: "Trava", en: "Lock" },
        note: { pt: "uma baixa de cada vez|na mesma cobrança", en: "one payment at a time|for the same charge" },
      },
      { x: 68, y: 512, name: { pt: "Pagamento", en: "Payment" } },
    ],
  },

  merge: {
    height: 536,
    rooms: [
      { x: 4, y: 4, w: 100, h: 528 },
      { x: 256, y: 4, w: 100, h: 528 },
      { x: 121, y: 372, w: 118, h: 122 },
    ],
    openings: [
      { x: 104, y: 123, axis: "v", length: 34 },
      { x: 256, y: 123, axis: "v", length: 34 },
      { x: 104, y: 263, axis: "v", length: 34 },
      { x: 256, y: 263, axis: "v", length: 34 },
      { x: 104, y: 437, axis: "v", length: 34 },
      { x: 121, y: 437, axis: "v", length: 34 },
      { x: 239, y: 437, axis: "v", length: 34 },
      { x: 256, y: 437, axis: "v", length: 34 },
    ],
    flows: [
      { points: [[30, 140], [292, 140]] },
      { points: [[30, 280], [292, 280]] },
      { points: [[30, 454], [292, 454]] },
    ],
    texts: [
      { x: 22, y: 38, name: { pt: "Origem", en: "Source" } },
      { x: 274, y: 38, name: { pt: "Destino", en: "Target" } },
      { x: 180, y: 122, anchor: "middle", name: { pt: "Já existe", en: "It exists" } },
      { x: 180, y: 166, anchor: "middle", note: { pt: "usa o registro|do destino", en: "the target one|is reused" } },
      { x: 180, y: 262, anchor: "middle", name: { pt: "Id de texto", en: "Text id" } },
      { x: 180, y: 306, anchor: "middle", note: { pt: "mantém o id", en: "keeps the id" } },
      { x: 180, y: 356, anchor: "middle", name: { pt: "Id numérico", en: "Number id" } },
      { x: 180, y: 402, anchor: "middle", note: { pt: "mapa de ids|antigo e novo", en: "map of old|and new ids" } },
      { x: 180, y: 520, anchor: "middle", note: { pt: "ganha id novo", en: "gets a new id" } },
    ],
  },

  mcp: {
    height: 560,
    rooms: [
      { x: 4, y: 56, w: 352, h: 112 },
      { x: 4, y: 168, w: 176, h: 262 },
      { x: 180, y: 168, w: 176, h: 142 },
      { x: 180, y: 310, w: 176, h: 120 },
      { x: 4, y: 430, w: 352, h: 126 },
    ],
    openings: [down(40, 168), down(216, 168), down(40, 430), down(216, 430)],
    checks: [
      { x: 22, y: 56, axis: "h", length: 36, hinge: "end", opens: 1 },
      { x: 198, y: 310, axis: "h", length: 36, hinge: "end", opens: 1 },
    ],
    flows: [
      { points: [[40, 6], [40, 484]] },
      { points: [[40, 146], [216, 146], [216, 484]] },
    ],
    texts: [
      { x: 68, y: 28, name: { pt: "Claude, ChatGPT ou Cursor", en: "Claude, ChatGPT or Cursor" } },
      {
        x: 76,
        y: 92,
        name: { pt: "Token da pessoa", en: "Personal token" },
        note: { pt: "escopos, empreendimentos|e validade", en: "scopes, developments|and expiry date" },
      },
      {
        x: 62,
        y: 206,
        name: { pt: "Leitura", en: "Read" },
        note: {
          pt: "usuário do|MySQL só|com SELECT||CPF e CNPJ|mascarados",
          en: "MySQL user|with only|SELECT||tax IDs|are masked",
        },
      },
      {
        x: 238,
        y: 206,
        name: { pt: "Escrita", en: "Write" },
        note: { pt: "prévia do|que muda", en: "preview of|the change" },
      },
      { x: 254, y: 348, note: { pt: "a pessoa|confirma|no chat", en: "the person|confirms in|the chat" } },
      { x: 28, y: 532, name: { pt: "Bancos da plataforma", en: "Platform databases" } },
    ],
  },

  assistant: {
    height: 572,
    rooms: [
      { x: 4, y: 52, w: 352, h: 84, kind: "new" },
      { x: 4, y: 136, w: 352, h: 84, kind: "new" },
      { x: 4, y: 220, w: 352, h: 104, kind: "new" },
      { x: 4, y: 324, w: 352, h: 128, kind: "new" },
    ],
    openings: [
      down(40, 52),
      down(40, 136),
      down(40, 220),
      down(40, 324),
      { x: 303, y: 324, axis: "h", length: 34 },
      { x: 303, y: 220, axis: "h", length: 34 },
    ],
    checks: [{ x: 22, y: 452, axis: "h", length: 36, hinge: "end", opens: -1 }],
    flows: [
      { points: [[40, 8], [40, 540]] },
      { points: [[248, 424], [320, 424], [320, 176]], dashed: true },
    ],
    texts: [
      { x: 68, y: 27, name: { pt: "Áudio do corretor", en: "Agent's voice message" } },
      { x: 68, y: 90, name: { pt: "Transcrição", en: "Transcription" }, note: same("Bedrock Data Automation") },
      {
        x: 68,
        y: 174,
        name: { pt: "Primeira chamada", en: "First call" },
        note: { pt: "extrai o que ele contou", en: "extracts what was said" },
      },
      {
        x: 68,
        y: 258,
        name: { pt: "Segunda chamada", en: "Second call" },
        note: { pt: "escolhe entre as tags|candidatas", en: "chooses from the|candidate tags" },
      },
      {
        x: 68,
        y: 362,
        name: { pt: "Ficha para conferir", en: "Card to check" },
        note: { pt: "ele confirma no botão", en: "the agent confirms it" },
      },
      { x: 240, y: 429, anchor: "end", note: { pt: "ou corrige", en: "or corrects it" } },
      { x: 68, y: 536, name: { pt: "Registro no CRM", en: "Saved in the CRM" } },
    ],
  },

  router: {
    height: 520,
    rooms: [
      { x: 4, y: 4, w: 352, h: 82 },
      { x: 4, y: 120, w: 176, h: 142 },
      { x: 4, y: 262, w: 176, h: 118 },
      { x: 180, y: 120, w: 176, h: 118 },
      { x: 180, y: 238, w: 176, h: 142 },
      { x: 4, y: 434, w: 352, h: 82 },
    ],
    openings: [
      down(34, 86),
      down(34, 120),
      down(34, 262),
      down(34, 380),
      down(34, 434),
      down(326, 86),
      down(326, 120),
      down(326, 238),
      down(326, 434),
    ],
    checks: [{ x: 308, y: 380, axis: "h", length: 36, hinge: "start", opens: -1 }],
    flows: [
      { points: [[34, 52], [34, 470]] },
      { points: [[326, 486], [326, 48]] },
    ],
    texts: [
      { x: 180, y: 50, anchor: "middle", name: { pt: "Sistemas da empresa", en: "Company systems" } },
      {
        x: 56,
        y: 156,
        name: { pt: "Saída", en: "Outbox" },
        note: { pt: "o pedido é|gravado antes|de sair", en: "the request|is saved|first" },
      },
      {
        x: 56,
        y: 298,
        name: same("Worker"),
        note: { pt: "envia e tenta|de novo", en: "sends it|and retries" },
      },
      {
        x: 304,
        y: 156,
        anchor: "end",
        name: { pt: "Dono", en: "Owner" },
        note: { pt: "acha quem|mandou", en: "finds who|sent it" },
      },
      {
        x: 304,
        y: 274,
        anchor: "end",
        name: { pt: "Resposta", en: "Reply" },
        note: { pt: "confere a|assinatura", en: "checks the|signature" },
      },
      { x: 180, y: 482, anchor: "middle", name: { pt: "Meta", en: "Meta" } },
    ],
  },

  estate: {
    height: 532,
    rooms: [
      { x: 4, y: 44, w: 78, h: 78, kind: "gone" },
      { x: 95, y: 44, w: 78, h: 78, kind: "gone" },
      { x: 186, y: 44, w: 78, h: 78, kind: "gone" },
      { x: 278, y: 44, w: 78, h: 78, kind: "gone" },
      { x: 4, y: 204, w: 352, h: 108 },
      { x: 4, y: 312, w: 352, h: 108 },
      { x: 4, y: 420, w: 352, h: 108 },
    ],
    openings: [
      down(43, 122),
      down(134, 122),
      down(225, 122),
      down(317, 122),
      down(43, 204),
      down(134, 204),
      down(225, 204),
      down(317, 204),
      down(43, 312),
      down(43, 420),
    ],
    flows: [
      { points: [[317, 90], [317, 236], [43, 236]], open: true },
      { points: [[225, 90], [225, 236]], open: true },
      { points: [[134, 90], [134, 236]], open: true },
      { points: [[43, 90], [43, 474]] },
    ],
    texts: [
      { x: 4, y: 22, note: { pt: "Antes, uma API e um banco para cada uma", en: "Before, an API and a database for each" } },
      { x: 68, y: 268, name: { pt: "Uma API", en: "One API" }, note: { pt: "descobre de quem é a requisição", en: "finds the agency of the request" } },
      {
        x: 68,
        y: 352,
        name: { pt: "Filtro por imobiliária", en: "Filter by agency" },
        note: { pt: "o Prisma acrescenta|em toda consulta", en: "Prisma adds it|to every query" },
      },
      { x: 68, y: 460, name: same("PostgreSQL"), note: { pt: "com os dados de todas", en: "with the data of all" } },
    ],
  },

  access: {
    height: 488,
    rooms: [
      { x: 4, y: 52, w: 352, h: 100 },
      { x: 4, y: 152, w: 352, h: 100 },
      { x: 4, y: 252, w: 352, h: 132 },
      { x: 4, y: 384, w: 352, h: 100 },
    ],
    openings: [{ x: 356, y: 325, axis: "v", length: 34 }, down(40, 52)],
    checks: [
      { x: 22, y: 152, axis: "h", length: 36, hinge: "end", opens: 1 },
      { x: 22, y: 252, axis: "h", length: 36, hinge: "end", opens: 1 },
      { x: 22, y: 384, axis: "h", length: 36, hinge: "end", opens: 1 },
    ],
    flows: [
      { points: [[40, 8], [40, 446]] },
      { points: [[40, 342], [359, 342]], dashed: true },
    ],
    texts: [
      { x: 68, y: 27, name: { pt: "Requisição", en: "Request" } },
      { x: 76, y: 108, name: { pt: "A pessoa fez login?", en: "Is the person logged in?" } },
      { x: 76, y: 208, name: { pt: "O perfil dela permite?", en: "Does the profile allow it?" } },
      { x: 76, y: 292, name: { pt: "O registro é dela?", en: "Is the record theirs?" } },
      { x: 334, y: 368, anchor: "end", note: { pt: "se não, 403 e log", en: "if not, 403 and a log" } },
      { x: 76, y: 440, name: { pt: "Dado", en: "Data" } },
    ],
  },

  therapy: {
    height: 520,
    rooms: [
      { x: 4, y: 4, w: 352, h: 92, kind: "gone" },
      { x: 4, y: 96, w: 176, h: 186, kind: "gone" },
      { x: 180, y: 96, w: 176, h: 186, kind: "gone" },
      { x: 4, y: 282, w: 352, h: 92, kind: "gone" },
      { x: 4, y: 424, w: 352, h: 92, kind: "gone" },
    ],
    openings: [down(40, 96), down(40, 282), down(210, 96), down(210, 282), down(326, 96), down(326, 374), down(326, 282), down(326, 424)],
    flows: [
      { points: [[40, 64], [40, 170]], dashed: true, open: true },
      { points: [[40, 170], [40, 326]], dashed: true },
      { points: [[210, 64], [210, 326]] },
      { points: [[326, 464], [326, 62]] },
    ],
    texts: [
      { x: 180, y: 52, anchor: "middle", name: { pt: "Provedor de pagamento", en: "Payment provider" } },
      {
        x: 60,
        y: 134,
        name: { pt: "Aviso", en: "Webhook" },
        note: { pt: "às vezes|não chega", en: "sometimes|gets lost" },
      },
      {
        x: 228,
        y: 134,
        name: { pt: "Rotina", en: "Job" },
        note: { pt: "pergunta|e confirma", en: "asks and|confirms" },
      },
      { x: 22, y: 354, name: { pt: "Sessão confirmada", en: "Confirmed session" } },
      {
        x: 22,
        y: 462,
        name: { pt: "Limpeza", en: "Cleanup" },
        note: { pt: "pergunta antes de apagar", en: "asks before it deletes" },
      },
    ],
  },

  skulled: {
    height: 574,
    rooms: [
      { x: 4, y: 48, w: 352, h: 70 },
      { x: 4, y: 118, w: 176, h: 88 },
      { x: 180, y: 118, w: 176, h: 88 },
      { x: 4, y: 206, w: 352, h: 92 },
      { x: 4, y: 338, w: 352, h: 92 },
      { x: 4, y: 470, w: 352, h: 100 },
    ],
    openings: [down(40, 48), down(40, 118), down(216, 118), down(40, 206), down(216, 206), down(40, 298), down(40, 338), down(40, 430), down(40, 470)],
    flows: [
      { points: [[40, 8], [40, 250]] },
      { points: [[40, 96], [216, 96], [216, 250]] },
      { points: [[40, 268], [40, 384]] },
      { points: [[40, 402], [40, 516]], dashed: true },
    ],
    texts: [
      { x: 68, y: 26, name: { pt: "Jogadores", en: "Players" } },
      { x: 68, y: 82, name: same("nginx") },
      { x: 64, y: 156, name: same("Site"), note: { pt: "instância 1", en: "instance 1" } },
      { x: 240, y: 156, name: same("Site"), note: { pt: "instância 2", en: "instance 2" } },
      { x: 68, y: 278, name: same("PostgreSQL") },
      {
        x: 68,
        y: 376,
        name: { pt: "Arquivo do pgBackRest", en: "pgBackRest archive" },
        note: { pt: "copia sem parar", en: "copies all the time" },
      },
      {
        x: 68,
        y: 508,
        name: { pt: "Banco de teste", en: "Test database" },
        note: { pt: "restaurado toda semana", en: "restored every week" },
      },
    ],
  },

  mat: {
    height: 540,
    rooms: [
      { x: 4, y: 4, w: 352, h: 78 },
      { x: 4, y: 82, w: 352, h: 78 },
      { x: 4, y: 160, w: 176, h: 104 },
      { x: 180, y: 160, w: 176, h: 104 },
      { x: 4, y: 340, w: 176, h: 130 },
      { x: 180, y: 340, w: 176, h: 130 },
    ],
    openings: [down(40, 82), down(40, 160), down(216, 160), down(296, 340), down(120, 340), down(120, 264), down(296, 264), down(40, 470)],
    flows: [
      { points: [[40, 46], [40, 238]] },
      { points: [[40, 142], [216, 142], [216, 238]] },
      { points: [[40, 530], [40, 440]] },
      { points: [[120, 366], [120, 292]] },
      { points: [[296, 366], [296, 292]] },
      { points: [[296, 292], [296, 368]] },
    ],
    texts: [
      { x: 68, y: 38, name: { pt: "Lista do deck", en: "Deck list" }, note: { pt: "no navegador", en: "in the browser" } },
      { x: 68, y: 120, name: { pt: "Cartas", en: "Cards" } },
      { x: 62, y: 206, name: same("PDF") },
      { x: 238, y: 206, name: { pt: "Partida|de teste", en: "Test|game" } },
      { x: 24, y: 400, name: { pt: "Cópia diária", en: "Daily copy" }, note: { pt: "no servidor", en: "on the server" } },
      { x: 200, y: 400, name: { pt: "Decks", en: "Decks" }, note: { pt: "de quem tem|conta", en: "of people with|an account" } },
      { x: 68, y: 522, name: same("Scryfall") },
    ],
  },
};
