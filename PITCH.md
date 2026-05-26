# Form Pitch — MiMo Orbit 100T Application

Two versions: **English** and **Indonesian**. Use the one that matches the form's language. Don't paste both.

---

## EN

**Project name:** mimo-coding-agent

**One-liner:** Universal OpenAI-compatible bridge that plugs Xiaomi MiMo V2.5 into Claude Code, Cursor, and OpenClaw with one command.

**What it does:**
mimo-coding-agent is an open-source CLI + local proxy that makes MiMo a drop-in provider for the three coding tools your FAQ already mentions: Claude Code, Cursor, and OpenClaw. Developers run `mimo init`, paste their MiMo key, and the tool writes the right config blocks into `~/.cursor`, `~/.config/claude-code`, and `~/.openclaw/providers`. The proxy handles model-name remapping, streaming, tool calls, and multimodal pass-through.

It also ships five curated coding presets (refactor, review, debug, write-test, plan) tuned for MiMo V2.5's reasoning strength, and a benchmark harness so devs can compare MiMo vs Claude / GPT / Kimi on their own repos.

**Why it matters for MiMo:**
Your FAQ explicitly markets MiMo to Claude Code / Cursor / OpenClaw users — that's the exact user this project unblocks. Most devs won't read API docs. They want `brew install`, paste key, done. mimo-coding-agent compresses your onboarding from 30 minutes of doc reading to 30 seconds of CLI.

**Tools used:** Node.js v20, Express, Commander, Inquirer, OpenClaw runtime
**Underlying model:** mimo-v2.5-reason (primary), mimo-v2.5-vision (multimodal)
**License:** MIT
**Repo:** https://github.com/adrlpz/mimo-coding-agent
**Landing:** https://adrlpz.github.io/mimo-coding-agent

**Proof of work / track record:**
- OrixaChain (OXC) — custom EVM L1, mainnet live: https://orixachain.com
- 404NotFound (404NF) — ERC-20 + EIP-7702 mint, mainnet: https://notfound.meme
- brainwave-agent — auto-signal Telegram bot (production)
- GitHub: https://github.com/adrlpz

**Roadmap (next 30 days):**
- VS Code Continue.dev preset
- Tool-calling conformance test suite (vs OpenAI spec)
- Public benchmark dashboard at https://mimo-bench.dev
- npm package + Homebrew tap
- Tutorial video + blog post

**Why I'd use the credits well:**
I run multiple production AI workloads (signal bot with real users, on-chain monitoring agents). Credits go directly into MiMo as the default coding model on my OpenClaw-based daily driver, plus serving the public benchmark dashboard so other developers can A/B MiMo against their current stack with zero friction. Every doc, video, and post will name MiMo and link to your platform.

---

## ID

**Nama proyek:** mimo-coding-agent

**Satu kalimat:** OpenAI-compatible bridge yang plug Xiaomi MiMo V2.5 ke Claude Code, Cursor, dan OpenClaw dalam satu perintah.

**Apa yang dia lakuin:**
mimo-coding-agent adalah CLI open-source + local proxy yang bikin MiMo jadi drop-in provider untuk tiga coding tool yang FAQ Anda sebutin: Claude Code, Cursor, dan OpenClaw. Developer jalanin `mimo init`, paste API key MiMo, dan tool ini auto-write config block ke `~/.cursor`, `~/.config/claude-code`, dan `~/.openclaw/providers`. Proxy handle model-name remap, streaming, tool calls, dan multimodal pass-through.

Juga ada lima preset coding (refactor, review, debug, write-test, plan) yang di-tune buat reasoning strength MiMo V2.5, plus benchmark harness biar dev bisa bandingin MiMo vs Claude / GPT / Kimi di repo mereka sendiri.

**Kenapa relevan buat MiMo:**
FAQ Anda explicitly nyebut MiMo untuk user Claude Code / Cursor / OpenClaw — itu user persis yang project ini unblock. Mayoritas dev gak akan baca dokumentasi API. Mereka mau `npm install`, paste key, selesai. mimo-coding-agent kompres onboarding Anda dari 30 menit baca docs jadi 30 detik CLI.

**Tools:** Node.js v20, Express, Commander, Inquirer, OpenClaw runtime
**Model:** mimo-v2.5-reason (primary), mimo-v2.5-vision (multimodal)
**License:** MIT
**Repo:** https://github.com/adrlpz/mimo-coding-agent
**Landing:** https://adrlpz.github.io/mimo-coding-agent

**Bukti karya:**
- OrixaChain (OXC) — custom EVM L1, mainnet live: https://orixachain.com
- 404NotFound (404NF) — ERC-20 + EIP-7702 mint: https://notfound.meme
- brainwave-agent — auto-signal Telegram bot (production)
- GitHub: https://github.com/adrlpz

**Roadmap 30 hari ke depan:**
- VS Code Continue.dev preset
- Tool-calling conformance test suite
- Public benchmark dashboard di https://mimo-bench.dev
- Publish ke npm + Homebrew tap
- Tutorial video + blog post

**Penggunaan kredit:**
Saya jalanin multiple production AI workload (signal bot dengan real user, on-chain monitoring agent). Kredit langsung dipakai untuk MiMo jadi default coding model di OpenClaw daily driver saya, plus serve public benchmark dashboard supaya developer lain bisa A/B MiMo vs stack mereka tanpa friction. Setiap dokumentasi, video, dan post akan menyebut MiMo dan link ke platform Anda.
