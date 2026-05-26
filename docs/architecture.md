# Architecture

```
┌─────────────────────┐
│ Claude Code / Cursor│
│ OpenClaw / cURL     │
└──────────┬──────────┘
           │ OpenAI-compatible HTTP
           ▼
┌─────────────────────┐
│  mimo-coding-agent  │   src/proxy.js
│      :4040          │   - model name remap
│                     │   - stream passthrough
│                     │   - tool-call passthrough
│                     │   - auth injection
└──────────┬──────────┘
           │ HTTPS
           ▼
┌─────────────────────┐
│  Xiaomi MiMo API    │
│  api.xiaomimimo.com │
│  V2.5 reason/vision │
│  /TTS               │
└─────────────────────┘
```

## Why a proxy?

Three reasons not to call MiMo directly from each tool:

1. **Model name mismatch** — Claude Code expects `claude-*`, Cursor expects `gpt-*`. The proxy remaps them to `mimo-v2.5-*` without each tool knowing.
2. **Single auth surface** — one `MIMO_API_KEY` instead of pasting it into 3 different tool configs.
3. **Tool-calling edge cases** — if MiMo's tool format diverges from OpenAI in some response field, the proxy can normalize it once instead of patching every client.

## Streaming

Streaming is pass-through (no buffering, no transform). Latency to first token = MiMo upstream + ~5ms.

## Tool calls

`tools` and `tool_choice` fields are passed through unchanged. If a client uses `parallel_tool_calls`, it's also forwarded.

## Logging

`MIMO_LOG_LEVEL=debug` logs every request/response with model name, stream flag, and status. No prompt content is logged by default — for that, set `MIMO_LOG_BODIES=1` (use only locally; never in shared environments).
