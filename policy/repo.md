# Repository

How a plug-in's repository relates to components.

| Rule | What | Why | Checked by |
| --- | --- | --- | --- |
| REPO-1 | The repository is listed in components' `tools/repositories.json`, kind `plug-in`, with `mcp` `local` when it runs a local MCP server, else `none` | scripts and rollouts go through that list; a plug-in missing from it misses every change | review |
| REPO-2 | components is pinned by a release's full commit SHA with its tag in a comment, in every workflow that uses it; Dependabot proposes the bumps | a moving ref changes a plug-in's site and checks without a pull request | review |
| REPO-3 | The repository is public: no credentials, tokens, account, team or project identifiers, personal paths or spend anecdotes in code, docs, commits or pull requests; a public OAuth client's identifier is not a secret and ships in the code | anyone can read it | review |
