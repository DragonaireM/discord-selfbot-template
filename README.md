# Discord Selfbot Template (discord.js 11.4.2)

A minimal, standalone workspace for running your own Discord selfbot script against the legacy `discord.js@11.4.2` API. Only `discord.js` is included — no example bots, data files, or extra dependencies.

## Why this workspace exists

`discord.js@11.4.2` is still published on npm, but a plain `npm install` fails on modern systems. The package declares optional peer dependencies (`sodium`, `uws`, `node-opus`, `erlpack`) that npm v7+ tries to install automatically, and `sodium` attempts to compile native libsodium, which fails without `libtool`.

This workspace ships an `.npmrc` containing `legacy-peer-deps=true`, which tells npm to skip those optional peers. The library then installs and runs normally.

## Requirements

- Node.js 16 or newer (tested on Node 20)
- npm

## Setup

```bash
npm install
cp .env.example .env
```

Open `.env` and set your token:

```
DISCORD_TOKEN=your_token_here
```

Alternatively, copy `config.example.json` to `config.json` and set `"token"`. The `DISCORD_TOKEN` environment variable takes priority over `config.json`.

## Run

```bash
npm start
```

If no token is found, the script exits with a helpful message instead of crashing.

## Writing your selfbot

Edit `index.js`. This workspace targets the **discord.js v11 API**, which differs from v12+:

- `client.channels.get(id)` — not `client.channels.cache.get(id)`
- `client.users.get(id)` — not `client.users.cache.get(id)`
- `client.guilds.get(id)` — not `client.guilds.cache.get(id)`
- Events are read from `message.channel.messages`, etc. via `.get()`/`.array()`, not collection managers.

A `!ping` example handler is included.

## Security

- Never commit `.env` or `config.json` — both are gitignored.
- Your token grants full access to your account. Treat it like a password.
- Do not share the workspace with your token filled in.

## Warning

Selfbots violate Discord's Terms of Service and can get your account banned. Use at your own risk, on accounts you are willing to lose.
