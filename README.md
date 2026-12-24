<p align="center"><img src="apps/site/public/press/hemmia-ghost.svg" width="96" alt="Hemmia, the house ghost"></p>

# Hemmia: a private, self-hosted AI chat for families

Hemmia is a free, open-source private AI chat for families. It runs at home on a Mac or with
Docker, uses local AI models through Ollama or LM Studio, and gives each person their own
encrypted account. An iPhone app is included.

**[Website](https://hemmia.app)** ·
**[Try the demo](https://hemmia.app/demo/?lang=en)** ·
**[iPhone app](https://apps.apple.com/app/id6832075318)** ·
**[Mac package](https://hemmia.app/download/)** ·
**[Questions and answers](https://hemmia.app/faq/)** ·
[Deutsch](README.de.md)

<p align="center"><img src="apps/site/public/img/hub-chat.en.webp" width="820" alt="Hemmia in the browser: a question about dinner ideas and the answer, with earlier chats in the sidebar"></p>

## Start it

**With Docker** (Linux, Windows with Docker Desktop, or a NAS). You need Docker with Compose, git,
and 8 GB of memory for a small local model, better 16 GB:

```sh
git clone https://github.com/andreask99/hemmia.git
cd hemmia/packaging/docker
./start.sh
```

This starts Hemmia, Ollama and a web search, and opens the setup in your browser. The first start
builds the image and takes a few minutes. More: [Docker guide](https://hemmia.app/guides/docker/).

**On a Mac** with Apple silicon: [download the package](https://hemmia.app/download/) and follow the
[Mac guide](https://hemmia.app/guides/mac/).

**Only on an iPhone**: install the [app](https://apps.apple.com/app/id6832075318) and add your own
Anthropic or OpenAI key. No computer at home needed.

## What it does

- **An account per person.** Chats are encrypted with a key that comes from each person's own
  passphrase. Other family members and the admin account can't open them.
- **Local models** through Ollama, LM Studio, llama.cpp or vLLM. Hemmia suggests models that fit the
  computer's memory.
- **Cloud models if you want them**: Anthropic, OpenAI and OpenRouter, with each person's own key.
- **Accounts for teenagers** that see only the models you allow, search the web with strict safe
  search or not at all, and can't create pictures.
- **Phones at home and away** without opening ports: with Hemmia Connect, a relay that can't read the
  traffic, or with your own Tailscale network.
- **For everyday life**: photos and PDFs, web search, pictures (on a Mac), a weekly planner, and a
  shopping list the family shares.
- **English, German, French and Italian.** No account with us, no ads, no tracking.

## How it compares

| | AI app from a company | Chat program on one computer | Hemmia |
| --- | --- | --- | --- |
| Where chats are stored | On the company's servers | On that computer | On your computer at home, encrypted per person |
| Several people | One account each, there | Usually one person | An account per person |
| On the phone, away from home | Yes | Usually not | Yes |
| Models | The company's | Local | Local, or cloud with your own key |
| Setup | None | Little | A Mac package or one Docker command |

## Limits

- Local models are slower and less capable than the best cloud models.
- The computer has to stay on. When several people ask a local model at once, answers come one after
  the other.
- While you use it, the hub has to decrypt your messages to answer them. Whoever has full control of
  that computer at that moment could in theory read them. See the
  [security design](docs/public/SECURITY.md).
- There is no Android app yet; Android phones use Hemmia in the browser.
- Hemmia is in beta and made by one person.

## What's in this repository

| Path | What it is |
| --- | --- |
| `apps/server` | The hub: Node 22 and Fastify, SQLite, per-user encryption |
| `apps/web` | The hub's web app (React) |
| `apps/mobile` | The phone app (Capacitor) with phone mode |
| `apps/relay` | Hemmia Connect, the relay for remote access |
| `apps/site` | The website |
| `packages/*` | Shared types, the AI provider clients, the relay protocol, UI components |
| `packaging/` | The macOS package and the Docker setup |
| `docs/public/` | Design and security model |

To develop: Node 22 and npm, then `npm install`, `npm run dev` and `npm run check`. See
[CONTRIBUTING.md](CONTRIBUTING.md).

## Questions and security

Ask in [Discussions](https://github.com/andreask99/hemmia/discussions); report bugs as an
[issue](https://github.com/andreask99/hemmia/issues). Please report security problems privately, as
described in [SECURITY.md](SECURITY.md).

## Licence

GNU Affero General Public License v3.0, see [LICENSE](LICENSE).
