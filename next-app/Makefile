# GPT-5 Next.js application tasks
# Run from next-app/: make <target>

.PHONY: help install dev build start lint typecheck test check clean

help:
	@printf '%s\n' \
		'install    Install application dependencies' \
		'dev        Start the Next.js development server' \
		'build      Create the production build' \
		'start      Start the production server (run build first)' \
		'lint       Run ESLint' \
		'typecheck  Run the TypeScript compiler without emitting files' \
		'test       Run Node.js unit tests' \
		'check      Run tests, typecheck, lint, and production build' \
		'clean      Remove generated Next.js and TypeScript output'

install:
	npm install

dev:
	npm run dev

build:
	npm run build

start:
	npm run start

lint:
	npx eslint .

typecheck:
	npm run typecheck

test:
	npm test

check: test typecheck lint build

clean:
	rm -rf .next out coverage
