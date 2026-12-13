# ChatGPT5 · Web4 — Rebuild

A clean Next.js App Router reconstruction based on the supplied deployment route/asset inventory and the uploaded `ChatGPT5-main.zip` source archive.

## Evidence and scope

The archive did **not** contain the deployed Next.js application. It contained an Electron window shell, a static HTML chat mock-up, experimental Python/Node scripts, sample CI workflows, and a Vercel deployment-log CSV. It did not contain `package.json`, Next.js source, the deployed `prompts.json`, Next.js chunks, or the deployed icons. This repository is therefore a new implementation of the documented surface, not a source-identical restoration.

The prompt catalog in `prompts/catalog.json` and the compatibility route `/prompts.json` contain a small reconstructed starter set. It is not the missing original 142 KB prompt library. The original prompt data and design cannot be recovered from a route-size inventory alone.

## Features

- Next.js App Router application with responsive chat interface.
- Server-side OpenAI Responses API and Google Gemini adapters.
- Provider configuration endpoint that reports readiness without exposing credentials.
- Markdown/GFM and KaTeX math rendering, prompt starter catalog, PWA manifest, `serviceWorker.js`/`serviceWorkerRegister.js`, compatible icon paths, and custom 404/500 screens.
- Input validation, same-origin request checks, bounded request sizes, per-process rate limiting, optional bearer access token, and server-only provider keys.
- Legacy generic CORS and unrestricted provider proxy routes return `410 Gone` by design. They are not recreated as open relays because that would expose SSRF, proxy-abuse, and billing risks.

## Requirements

- Node.js 20.9+ (Node.js 22 recommended)
- npm
- One provider key: `OPENAI_API_KEY` or `GOOGLE_API_KEY`
- `CHAT_ACCESS_TOKEN` for production deployments

## Run locally

```bash
cp .env.example .env.local
# Add CHAT_ACCESS_TOKEN and at least one provider key to .env.local
npm install
npm test
npm run lint
npm run build
npm run dev
```

Open `http://localhost:3000`. Enter the server's `CHAT_ACCESS_TOKEN` in Settings. API keys remain in server environment variables and are never sent to the browser.

## Environment variables

| Variable | Purpose |
|---|---|
| `CHAT_ACCESS_TOKEN` | Required in production; protects provider spend |
| `OPENAI_API_KEY` | Server-side OpenAI credential |
| `GOOGLE_API_KEY` | Server-side Google AI credential |
| `OPENAI_MODEL` | Optional model override; defaults to `gpt-5-mini` |
| `GOOGLE_MODEL` | Optional model override; defaults to `gemini-2.5-flash` |

For a multi-user public product, replace the shared bearer token and in-memory rate limit with real user authentication, per-user quotas, and a shared rate-limit store (for example Redis/Upstash). The in-memory limiter is a best-effort single-process safeguard, not a distributed control.

## API

- `GET /api/config` — provider readiness and access-control mode; no secrets returned.
- `POST /api/chat` — validated chat request. Body: `{ "provider": "openai|google", "messages": [{"role":"user|assistant|system", "content":"..."}] }` with optional `model`, `temperature`, and `maxOutputTokens`.
- `GET|POST /api/openai/*` — retired, returns `410`.
- `GET|POST /api/google/*` — retired, returns `410`.
- `GET|POST /api/cors/*` — retired, returns `410`.

## Security incident note

The supplied archive contains credential-like values embedded in `scripts/gpt-5-mini.sh`, including values assigned to `OPENAI_API_KEY` and NVIDIA NGC variables. Assume these values are compromised: revoke/rotate them with their respective providers, review usage and billing, and remove the exposed values from repository history. The rebuild intentionally does not copy the credential-bearing legacy scripts.

## Deployment

Deploy as a standard Next.js application (for example, Vercel). Configure the environment variables in the hosting platform. Do not deploy the legacy Azure/Jekyll/Pages sample workflows; they are unrelated to this Next.js application and contain inconsistent deployment configuration.

## Verification

Run `npm test`, `npm run lint`, and `npm run build` before deployment. Provider integration tests require real credentials and incur provider usage, so they are not run automatically in the unit test suite.


```makefile
┌───────────────|
│ Fetch OpenAPI │
│ Specs Repo    │
└───────┬───────┘
        ▼
┌───────────────┐
│ Patch Specs   │
│ Validate JSON │
└───────┬───────┘
        ▼
┌────────────────────────────┐
│ Compute Checksums           │
│ Skip unchanged specs        │
└───────┬────────────────────┘
        ▼
┌────────────────────────────┐
│ Generate TypeScript SDK     │
│  - Multi-file services      │
│  - Single-file services     │
│  - Model-only services      │
│  - Apply custom templates   │
└───────┬────────────────────┘
        ▼
┌────────────────────────────┐
│ Post-processing:           │
│  - Lint & Prettier         │
│  - Update index.ts         │
│  - Generate README/examples│
└───────┬────────────────────┘
        ▼
┌────────────────────────────┐
│ Smoke Tests (optional)     │
│ Compile + basic API calls  │
└───────┬────────────────────┘
        ▼
┌─────────────┐
│ Ready SDK   │
│ for use     │
└─────────────┘


```
hello
