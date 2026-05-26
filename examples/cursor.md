# Use MiMo in Cursor

`mimo init` writes `~/.cursor/mimo-provider.json`. Cursor picks it up on next launch.

In Cursor:
1. `Cmd+Shift+P` → "Open Model Settings"
2. You should see `mimo-v2.5-reason` and `mimo-v2.5-vision` in the model list
3. Select `mimo-v2.5-reason` for the chat sidebar
4. Composer (`Cmd+I`) → also select MiMo

Tab autocomplete:
- Cursor's tab uses its own model — that's not switchable. The chat and composer are.

Recommended preset for the chat:
```
You are using mimo-v2.5-reason. Be concise. Show diffs, not full files. Match existing style.
```

Paste that into Cursor's "Rules for AI" setting (Settings → Rules).
