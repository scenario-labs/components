---
name: plugin-maintain
description: Check a Scenario plug-in repository against the plug-in policy in scenario-labs/components and report each rule it keeps or breaks, with evidence and the fix, when asked to audit, check, fit-gap or maintain a Scenario plug-in, or whether it follows the MCP standard or reuses components.
metadata:
  claude-skill: plugin-maintain
  internal: true
---

# Maintain a Scenario plug-in

Report where one plug-in stands against the plug-in policy. The report changes nothing; fixes go through pull requests, one per topic (`plugin-rollout` when every plug-in needs the same one).

1. **Which policy.** Find the components release the plug-in pins (`grep -rn 'scenario-labs/components' .github/`). Read `policy/` at that tag, and at components' newest release if it is newer: a rule only in the newer one is "to adopt", not "breaks".
2. **Run what is checked.** For each rule whose "Checked by" names a command, run it in the plug-in's checkout at the pinned release, through `npx github:scenario-labs/components#<tag>`:
   - MCP-1 to MCP-6, when the plug-in runs a local MCP server: `components mcp-check <snapshot>` on the committed snapshot; no snapshot breaks MCP-7. Without a local server, the MCP rules are not applicable. Either way, the plug-in's `mcp` in components' `tools/repositories.json` must say the same (`local` or `none`), or REPO-1 breaks.
   - SITE-5: `components handbook --no-pdf --out <scratch dir>`.
   Each problem printed names its rule. Rules checked by the action: read the plug-in's last Pages run (`gh run list --workflow pages.yml --limit 1`).
3. **Review the rest.** For each rule checked by review, find the evidence in the repository: a file and line, a workflow, a test. "Keeps" needs evidence; without it, say "unknown" and what would settle it. Never run a paid generation or sign in to a real account to check a rule.
4. **Report** one table, every rule of the policy in order:

   | Rule | Status | Evidence | Fix |
   | --- | --- | --- | --- |

   Status is keeps, breaks, to adopt, unknown or not applicable (say why, such as no local MCP server). Then the gaps grouped by topic, each with the pull request that would close it.
5. **Public repository.** The plug-in's repository and its issues are public: a report posted there names no account, team, project or internal system.

When a gap is in the policy itself (a rule that no longer fits, a check that is wrong), say so and propose the change in components instead of working around it in the plug-in.
