# openai-voice-agent
OpenAI Voice Agent using Realtime API

Based on [this](https://openai.github.io/openai-agents-js/guides/voice-agents/quickstart)

## Setup

```bash

npm create vite@latest my-project --template vanilla-ts

npm install @openai/agents zod@3

```

## Generate a client ephemeral token

```bash

curl -X POST https://api.openai.com/v1/realtime/client_secrets \
   -H "Authorization: Bearer $OPENAI_API_KEY" \
   -H "Content-Type: application/json" \
   -d '{
     "session": {
       "type": "realtime",
       "model": "gpt-realtime"
     }
   }'

```

The response will contain a **client_secret.value** value that you must copy into `voice-agent.ts`.
Note that this key is only valid for a short period of time and will need to be regenerated.

## Fire up the engines and start talking

```bash

cd voice-agent

npm install
npm run dev

```
