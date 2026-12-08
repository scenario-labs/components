# Plug-in policy

What every Scenario plug-in keeps, one file per topic. Each rule has an ID,
the reason for it and how it is checked: by a components command its CI runs,
or by review. Checks, reports and pull requests name rules by their ID.

| Topic | File |
| --- | --- |
| The repository and its components pin | [repo.md](repo.md) |
| The site, the handbook and the download | [site.md](site.md) |
| Sign-in | [auth.md](auth.md) |
| Calls to Scenario's API | [sdk.md](sdk.md) |
| A local MCP server for agents | [mcp.md](mcp.md) |

The skills in `skills/` apply it: `plugin-create` starts a plug-in that keeps
every rule, `plugin-maintain` reports where one does not, and
`plugin-rollout` takes one change to every plug-in.

A plug-in follows the policy of the components release it pins. A rule
changes here, with its check in the same pull request; a new or stricter
checked rule is a breaking change for the plug-ins (AGENTS.md, "Rules").
