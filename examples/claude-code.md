# Use MiMo in Claude Code

After `mimo init` and `npm start`, MiMo is registered as a provider.

```bash
# Switch model in Claude Code
claude --model mimo-v2.5-reason "refactor src/utils/parse.js"

# Or set as default
echo 'export CLAUDE_DEFAULT_MODEL=mimo-v2.5-reason' >> ~/.bashrc
```

Verify it's hitting MiMo (not Anthropic):
```bash
mimo doctor
# proxy ok · upstream https://api.platform.xiaomimimo.com/v1 · model mimo-v2.5-reason
# upstream auth ok
```

In a Claude Code session you should see usage logs hit `:4040` instead of api.anthropic.com.

## Multimodal (vision) example

```bash
claude --model mimo-v2.5-vision "explain the architecture in this diagram" --attach diagram.png
```

The proxy passes image parts through to MiMo's vision endpoint.
