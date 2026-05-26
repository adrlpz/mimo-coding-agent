// examples/api-direct.js — call MiMo directly without the proxy.
// Useful for quick testing or if you don't need Claude Code/Cursor integration.
import 'dotenv/config';
import fetch from 'node-fetch';

const r = await fetch(`${process.env.MIMO_BASE_URL}/chat/completions`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${process.env.MIMO_API_KEY}`,
  },
  body: JSON.stringify({
    model: 'mimo-v2.5-reason',
    messages: [
      { role: 'system', content: 'You are a senior engineer.' },
      { role: 'user', content: 'In 3 lines, explain when to use a binary heap.' },
    ],
    temperature: 0.2,
  }),
});

const j = await r.json();
console.log(j.choices?.[0]?.message?.content || j);
