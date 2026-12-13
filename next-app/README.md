# GPT-5 mini — Next.js application

Isolated Next.js App Router application under `next-app/`; existing root Node, static frontend and research/ML work are preserved.

## Requirements and local setup
- Node.js 20.9+
- OpenAI API key

```sh
cd next-app
cp .env.example .env.local
# Set OPENAI_API_KEY in .env.local
npm install
npm run dev
```
Open http://localhost:3000.

## Environment
- `OPENAI_API_KEY`: server-only provider credential.
- `OPENAI_MODEL`: optional model override; defaults to `gpt-5-mini`.
- `CHAT_ACCESS_TOKEN`: required in production. The user enters this shared access key at the app's access screen; it is sent as a Bearer header and kept only in component memory.
- `NEXT_PUBLIC_APP_NAME`: optional app label.

Never prefix secrets with `NEXT_PUBLIC_`. Do not commit `.env.local` or provider keys.

## Checks
```sh
npm test
npm run typecheck
npm run lint
npm run build
```

## Vercel
Set the Vercel project's **Root Directory** to `next-app`; Vercel should detect Next.js automatically. Configure the environment variables in Vercel project settings. The legacy root `vercel.json` belongs to the existing app and should not be used as the Next.js app configuration.

The shared access token is a deployment safeguard, not a full identity system. Before a public multi-user launch, replace it with authenticated sessions, per-user quotas, rate limiting and abuse monitoring.

## Scope
- Original root project remains intact.
- `/api/chat` validates a bounded conversation and streams the OpenAI Responses API.
- `/api/config` returns non-secret provider configuration.
- Legacy generic CORS and direct provider proxy paths return HTTP 410.
- `prompts.json` is a starter catalogue, not a recovered copy of the unavailable deployment prompt file.
- The service worker caches only the app shell; API requests are never cached.
