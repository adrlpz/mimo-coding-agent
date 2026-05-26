# Use MiMo in OpenClaw

`mimo init` writes `~/.openclaw/providers/mimo.json`.

Reload OpenClaw to register the provider:
```bash
openclaw gateway restart
```

Set MiMo as the default model for an agent:
```bash
# In ~/.openclaw/agents.json — find your agent block, set:
{
  "id": "myagent",
  "model": "mimo/mimo-v2.5-reason",
  ...
}
```

Or, per-session override from chat:
```
/model mimo/mimo-v2.5-reason
```

Verify:
```bash
openclaw status
# providers: anthropic, kimi, openrouter, mimo (active)
```

## Tool-calling note

OpenClaw's tool/function calls go through the OpenAI-compatible interface — the proxy passes `tools` and `tool_choice` straight through. If MiMo's tool format diverges in some edge case, set:
```bash
export MIMO_LOG_LEVEL=debug
```
and inspect proxy logs to see request/response shape.
