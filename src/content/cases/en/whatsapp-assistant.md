---
system: assistant
title: WhatsApp assistant for real estate agents
summary: An assistant that listens to a real estate agent's voice message on WhatsApp and records the meeting in the CRM. It is a pilot.
role: I built it in October 2026 with models from Amazon Bedrock. Only a short list of users takes part in the pilot.
stack: [TypeScript, NestJS, Amazon Bedrock, WhatsApp, MySQL]
drawing: The voice message is transcribed. A model extracts what the agent said. Then the CRM tags are chosen, each with the words that support it. The result becomes a summary card that goes back to the agent, who corrects it with another message or confirms it with a button. Only then does it enter the CRM.
---

Agents spend the day out of the office and already use WhatsApp all the time. After a visit, they record a voice message about how it went, and the assistant sends back a card with the client, a summary of the meeting and the next appointment.

## The agent always confirms

They check the card, correct it with another message if they want and confirm with a button. Only then does the meeting go into the history of the client.

## From voice to record

Amazon Bedrock transcribes the audio. A language model extracts what the agent said, and a second step chooses the CRM tags and shows the words that support each one. With the work divided like this, I use a low-cost model.
