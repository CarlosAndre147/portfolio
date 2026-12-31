---
system: mcp
title: MCP server for the sales platform
summary: It connects assistants such as Claude and ChatGPT to the data of the sales platform, with the access of each person.
role: I created it in September 2026 and wrote the first version and the security layer. In December it had 65 tools, and a colleague wrote some of them.
stack: [TypeScript, MCP, MySQL, AWS, GitHub Actions]
drawing: The assistant comes in with the token of a person, which sets the scopes, the developments and the expiry date. From there it can take two paths. Reading uses a database user that can only run SELECT, and tax IDs come back masked. Writing first shows a preview of the change and only saves it after the person confirms in the chat.
---

MCP is the protocol that connects AI assistants to other systems. With this server, a manager can ask the assistant how many units were sold this month or which payments are late, and the answer comes from the company's own data.

## Answers that follow the business rules

The tools already know what the company counts as a sale or as a late payment. The assistant does not have to guess, and the answer follows the same rules as the system.

## Everyone has their own access

Each person creates a token, which limits the subjects, the developments and how long it is valid. Tax IDs come back masked, and every query is recorded on a monitoring screen.

## Changes need a confirmation

Before it changes anything, the assistant shows the data as it is and as it will be. The change is only saved after the person confirms in the chat. Queries run with a database user that can only read.
