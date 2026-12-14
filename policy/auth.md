# Sign-in

How a plug-in signs people in to Scenario.

| Rule | What | Why | Checked by |
| --- | --- | --- | --- |
| AUTH-1 | Sign in through the system browser with Scenario's OAuth: the plug-in's own public application, Authorization Code with S256 PKCE and a loopback redirect, consent at auth.scenario.com | no key to create and paste; each plug-in is its own client, which can be metered and revoked | review |
| AUTH-2 | No client secret or other server credential ships in the plug-in | anything in the package is public | review |
| AUTH-3 | People choose the team and the project their work goes to; nothing that costs anything runs before, and every request carries the chosen project | a paid generation never lands somewhere unintended | review |
| AUTH-4 | An API key and secret stay available as another way to sign in | scripts, remote machines and people who prefer keys | review |
| AUTH-5 | Tokens and secrets are kept in the system's credential store (macOS Keychain, Windows Credential Manager, the Secret Service on Linux), never in a project, scene or settings file | project files are shared and committed | review |
| AUTH-6 | Sign out removes the stored tokens and secrets | the next person at the machine starts signed out | review |
| AUTH-7 | Browser sign-in is the default: a new install with no saved credentials offers "Sign in with Scenario" first; an install signed in with an API key keeps it after an update; keys from environment variables stay an explicit choice; a test covers a new and an updated install | a new user never has to find, create and paste a key; an update never signs anyone out | review |
