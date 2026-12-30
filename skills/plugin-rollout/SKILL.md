---
name: plugin-rollout
description: Take one change of the plug-in policy or of components to every Scenario plug-in at once, as one batch of pull requests (one per repository, same branch and title, tracked on one issue), when asked to roll out, apply everywhere or batch a change across the Scenario plug-ins.
metadata:
  claude-skill: plugin-rollout
  internal: true
---

# Roll a change out to every plug-in

Work by topic, not by plug-in: one issue in scenario-labs/components, one pull request in each plug-in that needs it, opened together. A pull request cannot span repositories, so the batch is what keeps them one change.

1. **The issue and the components side.** Start from the components issue that states the change. If the change needs components itself (a rule in `policy/`, a check, an action input), that pull request merges and is released first; the plug-ins then pin that release.
2. **The repositories.** Read `tools/repositories.json` in components and take the entries of kind `plug-in`, minus any the person excludes; a change to the local MCP servers takes those with `"mcp": "local"`. Never work from a list kept elsewhere (an issue, a note, memory). Read each one's `AGENTS.md` (or `CLAUDE.md`) before changing it: its commit scopes, checks and pull request template are its own.
3. **One pull request per repository**, all alike:
   - branch `<type>/<topic>` and title `<type>(<scope>): <summary>`, the same summary everywhere, the scope from that repository's commitlint config;
   - the body follows that repository's template, cites the rule IDs it brings the plug-in to, and says `Refs scenario-labs/components#<n>`;
   - the same components release pinned in each;
   - each repository's own checks run and pass before its pull request is ready; a repository that cannot comply yet gets a draft, with what blocks it.
4. **Track the batch** on the components issue: a checklist with one line per repository and its pull request, updated as they merge. The issue closes when every line is merged or explicitly left out with a reason.
5. **Afterwards**, run `plugin-maintain` on one plug-in to confirm the rules now read "keeps".

The plug-ins are public repositories: no account, team or project identifier in any branch, commit or pull request of the batch.
