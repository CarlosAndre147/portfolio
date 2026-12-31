---
system: assistant
title: WhatsApp assistant for real estate agents
summary: Agents describe a client meeting in a voice or text message, and the assistant adds it to the CRM after they confirm.
role: I built it in October 2026 with models from Amazon Bedrock. It is a pilot, open to a closed list of users.
room: WhatsApp|assistant
note: Pilot
stack: [TypeScript, NestJS, Amazon Bedrock, WhatsApp, MySQL, AWS]
drawing: The voice message is transcribed. A first call to the model extracts what the agent said. A second call picks tags only from a list of candidates. The result becomes a summary card that goes back to the agent, who corrects it with another message or confirms it with a button. Only then does it enter the CRM.
doors:
  - to: sales
    text: Once confirmed, the meeting is added to the history of the lead.
---

Real estate agents spend the day out of the office, and updating the CRM is the task they leave for later. They already use WhatsApp all day, so the assistant is there. After a visit, the agent records a voice message about how it went.

## What happens to a message

The back end recognises the agent by the phone number. Bedrock Data Automation transcribes the audio, and Amazon Nova Lite extracts the details through the Converse API. The assistant looks for the lead only among the ones that this agent can already see in the CRM. Then it sends back a card with what it understood.

If something is wrong, the agent sends another message to correct it. Nothing is saved before they press the confirm button. Messages in one conversation are handled in order, so a correction never gets ahead of the audio it corrects.

## Seven out of twenty

In my first check I used 20 real messages, and the model got 7 of them right.

The errors were in the tags. The CRM has hundreds of tags, and I was asking the model to understand the meeting and choose the tags in one prompt, with the whole list in front of it. I split the work into two calls. The first one only extracts what the agent said. The second one chooses from a short list of candidates and has to show the words that support each choice.

I did not move to a more expensive model. My specification estimates the AI cost of each message, and the problem was the question I was asking.

## What is switched off

The code can also change the lead's own record from the conversation. I left that off by default, so in the pilot the assistant only records meetings and appointments. The module has 19 test files.
