---
system: assistant
title: WhatsApp assistant for real estate agents
summary: A pilot in which real estate agents describe a meeting in a voice message and the assistant adds it to the CRM.
role: I built it in October 2026 with models from Amazon Bedrock. Only a short list of users takes part in the pilot.
stack: [TypeScript, NestJS, Amazon Bedrock, WhatsApp, MySQL, AWS]
drawing: The voice message is transcribed. A first call to the model extracts what the agent said. A second call picks tags only from a list of candidates. The result becomes a summary card that goes back to the agent, who corrects it with another message or confirms it with a button. Only then does it enter the CRM.
---

Agents spend the day out of the office and leave the CRM for later. With the assistant, they record a voice message on WhatsApp after a visit and get a card with what it understood. Nothing is saved before they confirm.

## Seven out of twenty

In my first check, with 20 real messages, the model got 7 of them right. The errors were in the tags, because I was asking it to understand the meeting and choose from hundreds of tags in one prompt.

I split the work into two calls. The first one only extracts what the agent said. The second one chooses from a short list of candidates and has to show the words that support each choice.

## What is switched off

The code can also change the lead's own record from the conversation. I left that off, so in the pilot the assistant only records meetings and appointments.
