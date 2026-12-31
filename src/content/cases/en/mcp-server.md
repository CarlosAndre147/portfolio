---
system: mcp
title: MCP server for the sales platform
summary: It lets assistants such as Claude and ChatGPT read and change CRM, sales and finance data with the access of each person.
role: I created it in September 2026 and wrote the first version, the read tools, the first write flow and the security layer. In December 2026 it had 65 tools, and a colleague wrote some of them.
stack: [TypeScript, MCP, MySQL, AWS, GitHub Actions]
drawing: The assistant comes in with the token of a person, which sets the scopes, the developments and the expiry date. From there it can take two paths. Reading uses a database user that can only run SELECT, and tax IDs come back masked. Writing first shows a preview of the change and only saves it after the person confirms in the chat.
related:
  - to: sales
    text: Leads, pipelines, units and proposals come from the database of this platform.
  - to: finance
    text: Boletos, installments and contracts come from the finance database.
---

A manager can ask an AI assistant how many units were sold this month, or which boletos, the payment slips used in Brazil, are late. This server sits between the assistant and the databases of the platform. I wrote it in TypeScript with the official SDK. It works with Claude, ChatGPT, Cursor and any other client that speaks the protocol.

A plain database connection would not be enough. The model could write correct SQL and still get the business rule wrong, for example what counts as a sale. The read tools already include those rules.

## Everyone has their own access

Each person creates a token on a screen of the platform. The token says which subjects they can ask about, which developments they can see and when it expires. The server only stores a hash, so reading the database does not give anyone a working token. Every query is recorded on a monitoring screen.

## Reads that cannot write

Queries run with a MySQL user that only has SELECT. If there is a bug in a tool, or a malicious instruction in a prompt, MySQL itself refuses the change on that path.

People with the right scope can also send their own SQL. The server refuses queries that touch secret columns or internal tables, and tax IDs come back masked.

## Writes in two steps

The first call validates the change with the same rules as the screen. It returns the difference between the saved data and the new data, together with a code that works only once. The second call needs that code, and it only happens after the person confirms in the chat.

A model can misunderstand a request. With the preview, the person can see the mistake before the data changes.

## Text that gives orders

Notes on a lead are free text, so anyone could write an instruction for the model there. The server marks text from the database as data, so the assistant does not follow what is written in it. This makes the attack harder, but it does not make it impossible. That is why the read-only user and the confirmation do not depend on it.

## One test calls every tool

A smoke test calls every tool, and a script goes through the whole flow over HTTP. GitHub Actions deploys the server to a Linux machine with pm2. The server can also read attached PDFs, images, Word files and spreadsheets, so people can ask about a document without opening it.
