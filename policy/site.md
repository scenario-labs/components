# Site and handbook

A plug-in's site is its handbook and its download, built by components.

| Rule | What | Why | Checked by |
| --- | --- | --- | --- |
| SITE-1 | The site is built by components' action from the plug-in's `handbook.config.json`, and served at `<host>.scenario.com` (the `site` key) | one look and one build for every plug-in; link previews need the absolute address | review |
| SITE-2 | The handbook is built from the newest published release's docs; the action takes `main`'s, with a warning, only until a release has `handbook.config.json` | it never describes what people cannot download yet | the action |
| SITE-3 | The release package is served under `/download/`, with its checksum and build provenance verified first (the action's `download` input) | people download what CI built | the action |
| SITE-4 | The handbook is written for the people who use the plug-in, who may never have opened a terminal: one user doc (such as `docs/HANDBOOK.md`) read whole, no build, test, architecture or contributor content | contributors read the repository; users read the handbook | review |
| SITE-5 | Every page keeps the public-content rules: no em dash, no machine path, no address but support@scenario.com, every relative link and picture resolved (site-absolute `/` links are the site's to serve and are not checked) | the handbook is public and printed | `components handbook` |
