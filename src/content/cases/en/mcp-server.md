---
system: mcp
title: MCP server for the sales platform
summary: It lets assistants such as Claude and ChatGPT read and change the data of the platform with the access of each person.
role: I created it in September 2026 and wrote the first version and the security layer. In December it had 65 tools, and a colleague wrote some of them.
stack: [TypeScript, MCP, MySQL, AWS, GitHub Actions]
drawing: The assistant comes in with the token of a person, which sets the scopes, the developments and the expiry date. From there it can take two paths. Reading uses a database user that can only run SELECT, and tax IDs come back masked. Writing first shows a preview of the change and only saves it after the person confirms in the chat.
---

A manager can ask an assistant how many units were sold this month. A plain database connection would not be enough, because the model could write correct SQL and still get the rule wrong, for example what counts as a sale. The read tools already include those rules.

## Reads that cannot write

Queries run with a MySQL user that only has SELECT. Each person has their own token, which limits the subjects and the developments they can see. Tax IDs come back masked.

## Writes in two steps

The first call validates the change and returns a preview. The second one only happens after the person confirms in the chat. If the model misunderstood, they can see the mistake before the data changes.

## Text that gives orders

Anyone could write an instruction for the model in the notes of a lead. The server marks text from the database as data, which makes the attack harder but not impossible. That is why the read-only user and the confirmation do not depend on it.
