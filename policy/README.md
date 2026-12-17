# Plug-in policy

What every Scenario plug-in keeps, one file per topic. Each rule has an ID,
the reason for it and how it is checked: by a components command its CI runs,
or by review. Checks, reports and pull requests name rules by their ID.

| Topic | File |
| --- | --- |
| A local MCP server for agents | [mcp.md](mcp.md) |

A plug-in follows the policy of the components release it pins. A rule
changes here, with its check in the same pull request; a new or stricter
checked rule is a breaking change for the plug-ins (AGENTS.md, "Rules").
