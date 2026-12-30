---
name: plugin-create
description: Start a new Scenario plug-in repository (a DCC or editor integration) that keeps every rule of the plug-in policy in scenario-labs/components from its first release, when asked to create, scaffold or set up a new Scenario plug-in.
metadata:
  claude-skill: plugin-create
  internal: true
---

# Create a Scenario plug-in

A new plug-in starts compliant: its first pull requests meet every rule of the plug-in policy, so nothing has to be caught up later. The policy is the source of truth; this skill is the order to apply it in.

1. **Read the policy at the release you will pin.** Find components' newest release (`gh release list -R scenario-labs/components --limit 1`), then read `policy/README.md` and every topic file at that tag (`gh api repos/scenario-labs/components/contents/policy?ref=<tag>`, or a checkout). Note each rule ID: the pull requests below cite them.
2. **Repository (REPO-*).** The repository is public from day one, so check every file, commit message and pull request against REPO-3 before pushing. Add the plug-in to components' `tools/repositories.json` (kind `plug-in`, `mcp` `local` or `none`) in a components pull request, and change `mcp` there when a local MCP server lands. Pin components by commit SHA with the tag in a comment (REPO-2) and let Dependabot bump it.
3. **API and sign-in (SDK-*, AUTH-*).** Call the API through Scenario's official SDK when the plug-in's language has one (SDK-1). Sign in with the browser as the plug-in's own public OAuth application (AUTH-1): the application is registered by a Scenario instance owner, through Scenario's internal process, not in this repository; ask the person you work with to request it. Its client identifier is public and ships in the code; no secret does (AUTH-2). Make it the default for a new install (AUTH-7). Keep the API key path (AUTH-4), the team and project choice (AUTH-3) and the credential store (AUTH-5, AUTH-6). Show the price before a paid run (SDK-4). Take every model list, default and recommendation from the API, never from a list in the code (SDK-5).
4. **Local MCP server (MCP-*).** If the plug-in serves tools to agents, design them to the MCP rules from the start: a title, the four hints, a `Returns:` line, snake_case described parameters, at most 30 listed tools with the rest behind the catalog. Make the plug-in's tests write the server's tools as a snapshot and fail when it differs, and run components' `mcp-check` action on it in CI (MCP-7).
5. **Site and handbook (SITE-*).** Write the user doc first, for someone who has never opened a terminal (SITE-4). Add `handbook.config.json` (components' README, "Configuration"; its `test/fixtures/sample-plugin` is a complete example) with `site` set to the plug-in's `https://<host>.scenario.com` address, and a Pages workflow running components' action with the release package as `download` (SITE-1 to SITE-3). Build it locally with `components handbook --no-pdf` and read it in a browser.
6. **Check.** Run the `plugin-maintain` skill on the new repository: every rule should read "keeps". Report any that does not, with its rule ID, instead of calling the plug-in done.

Never invent a rule the policy does not state; if a choice is not covered, ask the person and propose a policy change in components.
