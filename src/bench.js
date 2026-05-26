// src/bench.js — minimal benchmark harness: same prompt, different models,
// score on latency + token cost + (optional) human-review.
// Usage: node src/bench.js
import 'dotenv/config';
import fetch from 'node-fetch';
import { promises as fs } from 'node:fs';

const TASKS = [
  {
    id: 'refactor-loop',
    system: 'You are a senior engineer. Reply with ONLY code.',
    user:
      'Refactor this JS to be functional and readable:\n\n' +
      'function f(arr){let r=[];for(let i=0;i<arr.length;i++){if(arr[i]>0)r.push(arr[i]*2);}return r;}',
  },
  {
    id: 'find-bug',
    system: 'You are a senior engineer. Identify the bug in 1 sentence, then fix it.',
    user:
      'function avg(nums){return nums.reduce((a,b)=>a+b)/nums.length}\n\n' +
      'Why does avg([]) crash?',
  },
  {
    id: 'design-api',
    system: 'You are a senior engineer. Reply concisely.',
    user:
      'Design a REST API for a URL shortener. Include: endpoints, auth, rate limit strategy, DB schema. Keep it under 30 lines.',
  },
];

const ENDPOINTS = [
  {
    name: 'mimo-v2.5-reason',
    url: 'http://127.0.0.1:4040/v1/chat/completions',
    model: 'mimo-v2.5-reason',
    headers: { Authorization: `Bearer ${process.env.MIMO_API_KEY || 'local'}` },
  },
  // Operator can uncomment to compare:
  // { name: 'gpt-4o', url: 'https://api.openai.com/v1/chat/completions', model: 'gpt-4o',
  //   headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } },
  // { name: 'claude-sonnet-4', url: 'https://api.anthropic.com/v1/messages', model: 'claude-sonnet-4',
  //   headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' } },
];

async function run(endpoint, task) {
  const t0 = Date.now();
  const body = {
    model: endpoint.model,
    messages: [
      { role: 'system', content: task.system },
      { role: 'user', content: task.user },
    ],
    temperature: 0.2,
  };
  try {
    const r = await fetch(endpoint.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...endpoint.headers },
      body: JSON.stringify(body),
    });
    const j = await r.json();
    const dt = Date.now() - t0;
    const out = j.choices?.[0]?.message?.content || JSON.stringify(j).slice(0, 200);
    return { ok: r.ok, latencyMs: dt, tokens: j.usage?.total_tokens, output: out };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

(async () => {
  const results = [];
  for (const task of TASKS) {
    for (const ep of ENDPOINTS) {
      process.stdout.write(`· ${ep.name} → ${task.id} ... `);
      const r = await run(ep, task);
      console.log(r.ok ? `${r.latencyMs}ms (${r.tokens || '?'} tok)` : `FAIL ${r.error}`);
      results.push({ task: task.id, model: ep.name, ...r });
    }
  }
  await fs.writeFile('bench-results.json', JSON.stringify(results, null, 2));
  console.log('\n→ bench-results.json');
})();
