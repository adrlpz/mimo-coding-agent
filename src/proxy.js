// src/proxy.js — OpenAI-compatible proxy → Xiaomi MiMo upstream
// Lets Claude Code, Cursor, OpenClaw, and any OpenAI client talk to MiMo
// transparently. Handles streaming, tool calls, and model name remapping.

import 'dotenv/config';
import express from 'express';
import fetch from 'node-fetch';

const {
  MIMO_API_KEY,
  MIMO_BASE_URL = 'https://api.xiaomimimo.com/v1',
  MIMO_DEFAULT_MODEL = 'mimo-v2.5-reason',
  MIMO_PROXY_PORT = 4040,
  MIMO_LOG_LEVEL = 'info',
} = process.env;

if (!MIMO_API_KEY) {
  console.error('[mimo] MIMO_API_KEY missing. Run `mimo init` or set it in .env');
  process.exit(1);
}

const log = (lvl, ...args) => {
  const order = { error: 0, warn: 1, info: 2, debug: 3 };
  if (order[lvl] <= order[MIMO_LOG_LEVEL]) {
    console.log(`[mimo:${lvl}]`, ...args);
  }
};

// Model name remap — clients may ask for gpt-4o, claude-sonnet, etc.
// We coerce to a sensible MiMo equivalent unless the client already
// requested a real MiMo model.
const remapModel = (requested) => {
  if (!requested) return MIMO_DEFAULT_MODEL;
  if (requested.startsWith('mimo-')) return requested;
  const map = {
    'gpt-4o': 'mimo-v2.5-reason',
    'gpt-4o-mini': 'mimo-v2.5-reason',
    'gpt-4': 'mimo-v2.5-reason',
    'claude-3-5-sonnet': 'mimo-v2.5-reason',
    'claude-3-opus': 'mimo-v2.5-reason',
    'claude-sonnet-4': 'mimo-v2.5-reason',
    'gpt-4-vision-preview': 'mimo-v2.5-vision',
  };
  return map[requested] || MIMO_DEFAULT_MODEL;
};

const app = express();
app.use(express.json({ limit: '32mb' }));

// Health check
app.get('/health', (_, res) => {
  res.json({ ok: true, upstream: MIMO_BASE_URL, model: MIMO_DEFAULT_MODEL });
});

// OpenAI-compatible: GET /v1/models
app.get('/v1/models', async (_req, res) => {
  try {
    const upstream = await fetch(`${MIMO_BASE_URL}/models`, {
      headers: { Authorization: `Bearer ${MIMO_API_KEY}` },
    });
    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    log('error', 'models upstream failed', err.message);
    res.status(502).json({ error: { message: err.message } });
  }
});

// OpenAI-compatible: POST /v1/chat/completions  (streaming + non-streaming)
app.post('/v1/chat/completions', async (req, res) => {
  const body = { ...req.body, model: remapModel(req.body.model) };
  log('debug', 'chat', { model: body.model, stream: !!body.stream });

  try {
    const upstream = await fetch(`${MIMO_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${MIMO_API_KEY}`,
      },
      body: JSON.stringify(body),
    });

    // Pass-through streaming (SSE)
    if (body.stream) {
      res.status(upstream.status);
      for (const [k, v] of upstream.headers.entries()) {
        if (['content-encoding', 'transfer-encoding'].includes(k)) continue;
        res.setHeader(k, v);
      }
      upstream.body.pipe(res);
      return;
    }

    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    log('error', 'chat upstream failed', err.message);
    res.status(502).json({ error: { message: err.message } });
  }
});

// OpenAI-compatible: POST /v1/embeddings (passthrough if MiMo supports)
app.post('/v1/embeddings', async (req, res) => {
  try {
    const upstream = await fetch(`${MIMO_BASE_URL}/embeddings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${MIMO_API_KEY}`,
      },
      body: JSON.stringify(req.body),
    });
    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    res.status(502).json({ error: { message: err.message } });
  }
});

app.listen(MIMO_PROXY_PORT, () => {
  log('info', `mimo-coding-agent proxy on http://127.0.0.1:${MIMO_PROXY_PORT}`);
  log('info', `upstream: ${MIMO_BASE_URL}`);
  log('info', `default model: ${MIMO_DEFAULT_MODEL}`);
});
