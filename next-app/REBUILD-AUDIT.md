# Rebuild audit notes

## Evidence from the inspected repository
- Root `package.json` defines an Express/Node service, not a Next.js application.
- Root `vercel.json` configures static assets and legacy API functions rather than Next.js App Router output.
- `api/chat.ts` enables wildcard CORS; its rate limiter is declared but middleware invocation is commented out.
- Root `server.js` implements a URL-based CORS relay and forwards request headers (except host/origin/referer) to allowlisted destinations.
- `api/config.js` contains Python import syntax despite its JavaScript extension.
- `api/server.js` mixes browser DOM code into a server-side Express handler.
- Root `.env` and `api/.env` were tracked. A credential-pattern scan detected a likely provider credential in the root environment file. Secret values are deliberately excluded from this report.

## Rebuild changes
- Adds an isolated Next.js App Router app at `next-app/`.
- Keeps provider credentials server-side and validates bounded chat input.
- Streams the OpenAI Responses API.
- Adds a production shared-token gate, security headers, starter prompts and minimal PWA shell.
- Retires generic CORS and direct provider proxy endpoints in this app with HTTP 410.
- Removes tracked root `.env` and `api/.env` from this proposed branch. Rotate any exposed credentials; deleting a file from the current tree does not erase Git history.

## Known gaps
- The deployment's original `prompts.json` and complete Next.js source were not present in the inspected repository. The included prompt file is explicitly a starter catalogue.
- The shared-token gate is not a complete user identity system. Add proper authentication, per-user quotas, rate limiting, audit logging and abuse protection before public multi-user access.
- Google AI is not integrated in this first app slice; direct legacy Google proxy access is retired.
- Run dependency installation, production build and browser-level tests in CI before promotion.
