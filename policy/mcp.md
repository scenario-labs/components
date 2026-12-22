# MCP: a plug-in's local server

A plug-in that runs a local MCP server for agents (`"mcp": "local"` in
`tools/repositories.json`) keeps the rules scenario-mcp
applies to its own tools, so an agent finds the same shapes and limits on
every Scenario server. The limits are scenario-mcp's
(`lib/tools/registry/description-budget.test.ts` and the default `tools/list`,
#197 and #469 there): change them there first, then here and in
`src/mcp/check.ts`.

| Rule | What | Why | Checked by |
| --- | --- | --- | --- |
| MCP-1 | Each tool name at most 64 letters, digits, `_`, `-` or `.`, and listed once | the Anthropic Directory's limit | `mcp-check` |
| MCP-2 | A title and `readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint` on every tool, never read-only and destructive at once | hosts decide what to auto-approve from them; the Anthropic Directory requires them | `mcp-check` |
| MCP-3 | A description of at most 2,048 characters with a `Returns:` line, and no `Args:` block | Claude Code drops the rest, and shows the model no output schema | `mcp-check` |
| MCP-4 | `inputSchema` an object of at most 4,500 B, every parameter in snake_case and described there, each description at most 1,024 characters | where hosts look for parameters; Codex drops property descriptions past 5,000 B | `mcp-check` |
| MCP-5 | The server's instructions at most 2,048 characters | Claude Code drops the rest | `mcp-check` |
| MCP-6 | At most 30 listed tools besides the catalog's; the rest catalog-only (`_meta: {"scenario.com/listing": "catalog"}`), behind `<prefix>_tools_list`, `<prefix>_tools_search` and the `<prefix>_tool_execute_<read\|write\|delete>` lane their hints call for | every listed tool costs context on every turn | `mcp-check` |
| MCP-7 | The server's tools committed as a snapshot, written by the plug-in's tests from the running server, which fail when it differs; CI runs `mcp-check` on it at the pinned components release | a rule that is not checked in CI drifts | review |

`mcp-check` prints each problem with its rule (README.md, "mcp-check").
