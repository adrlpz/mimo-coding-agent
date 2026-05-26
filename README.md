# mimo-coding-agent

> **Plug Xiaomi MiMo V2.5 into your coding workflow** — Claude Code, Cursor, OpenClaw, and any OpenAI-compatible client. One command, zero friction.

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![MiMo](https://img.shields.io/badge/MiMo-V2.5-orange.svg)](https://platform.xiaomimimo.com)
[![Node](https://img.shields.io/badge/node-%3E%3D20-green.svg)](https://nodejs.org)

`mimo-coding-agent` is a tiny, opinionated bridge that makes the **Xiaomi MiMo API** behave like a drop-in OpenAI/Anthropic provider for the coding tools you already use. It ships:

- A **universal OpenAI-compatible proxy** that routes Claude Code, Cursor, Continue, and any OpenAI client to MiMo
- A **one-command installer** that writes the right config blocks into `~/.cursor/mcp.json`, `~/.config/claude-code/`, `~/.openclaw/agents.json`
- **Curated coding presets** (refactor, review, debug, write-test, plan-architecture) tuned for MiMo V2.5
- **Streaming + tool-calling** parity so agentic workflows don't break
- A small **benchmark harness** to compare MiMo vs Claude/GPT/Kimi on your repo

---

## Why

Xiaomi shipped a flagship reasoning model (MiMo V2.5) and an OpenAI-compatible API platform. The 100T Token incentive program explicitly markets to **Claude Code / Cursor / OpenClaw users**. But every dev I asked still had to read the docs, copy-paste base URLs, and fight tool-calling format mismatches.

This project removes that friction. `mimo init` and you're coding with MiMo in 30 seconds.

## Quickstart

```bash
# 1. Install
npm i -g mimo-coding-agent

# 2. Configure (interactive)
mimo init
#   ? MiMo API key: ********
#   ? Default model: mimo-v2.5-reason
#   ? Install presets for: [x] Claude Code [x] Cursor [x] OpenClaw

# 3. Use — same commands you already know
claude        # now backed by MiMo
cursor        # MiMo available in model picker
openclaw      # MiMo provider auto-registered
```

## What's inside

```
mimo-coding-agent/
├── src/
│   ├── proxy.js              # OpenAI-compatible HTTP proxy → MiMo upstream
│   ├── installer.js          # Writes config for Claude Code / Cursor / OpenClaw
│   ├── presets/              # Curated system prompts for coding tasks
│   │   ├── refactor.md
│   │   ├── review.md
│   │   ├── debug.md
│   │   ├── write-test.md
│   │   └── plan.md
│   └── bench.js              # MiMo vs others benchmark harness
├── examples/
│   ├── claude-code.md        # End-to-end Claude Code demo
│   ├── cursor.md             # Cursor model setup
│   ├── openclaw.md           # OpenClaw provider config
│   └── api-direct.js         # Raw API call example
├── docs/
│   └── architecture.md
└── landing/
    └── index.html            # Project landing (deployable to GH Pages)
```

## Status

- [x] Proxy server (OpenAI ↔ MiMo)
- [x] CLI installer (`mimo init`, `mimo doctor`, `mimo bench`)
- [x] Claude Code preset
- [x] Cursor preset
- [x] OpenClaw provider config
- [x] Coding presets (5)
- [x] Benchmark harness
- [ ] VS Code Continue.dev preset (next)
- [ ] Tool-calling test suite (next)

## License

MIT — see [LICENSE](LICENSE)

---

Built by [@adrlpz](https://github.com/adrlpz) · Part of the [Xiaomi MiMo Orbit 100T Creator Program](https://100t.xiaomimimo.com/)
