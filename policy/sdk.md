# Scenario API

How a plug-in calls Scenario.

| Rule | What | Why | Checked by |
| --- | --- | --- | --- |
| SDK-1 | Scenario's REST API through Scenario's official SDK where one exists for the plug-in's language (Python, TypeScript); the REST API directly otherwise | one client, kept current with the API | review |
| SDK-2 | The plug-in's own calls never go through the hosted MCP server | the hosted server is for agents; the API is the supported contract | review |
| SDK-3 | Only the signed-in account's credentials are sent: an API key in the environment never overrides the chosen sign-in | a request must not run under another account | review |
| SDK-4 | A generation's price is shown before it runs, from the API's estimate | people know what they spend before they spend it | review |
| SDK-5 | Model lists, default models and recommendations come from the API at run time (`GET /recommendations/models`, `GET /models`): no model ID in product code or shipped files, no built-in fallback list; tests may name models | a built-in list goes stale with every model Scenario adds or retires, and only a release fixes it | review |
