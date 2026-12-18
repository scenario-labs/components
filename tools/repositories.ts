// The repositories components serves, read from repositories.json and
// checked, for scripts that go through each of them in turn: the plug-ins,
// which run its site action, and the sites that take its link-preview cards.

import fs from "node:fs";
import path from "node:path";

export type Kind = "plug-in" | "site";
/** Whether a plug-in runs a local MCP server, which the MCP rules (policy/mcp.md) apply to. */
export type Mcp = "local" | "none";
export interface Repository {
  /** owner/name on GitHub. */
  repository: string;
  name: string;
  kind: Kind;
  /** Plug-ins only. */
  mcp?: Mcp;
  description: string;
}

const FILE = path.join(import.meta.dirname, "repositories.json");
const KINDS: Kind[] = ["plug-in", "site"];
const MCPS: Mcp[] = ["local", "none"];

function checkRepositories(raw: unknown, file = FILE): Repository[] {
  if (!Array.isArray(raw) || !raw.length) throw new Error(`${file}: must list at least one repository`);
  const seen = new Set<string>();
  for (const r of raw) {
    const at = `${file}: ${JSON.stringify(r)}`;
    if (!r || typeof r !== "object") throw new Error(`${at}: not an object`);
    if (typeof r.repository !== "string" || !/^[\w.-]+\/[\w.-]+$/.test(r.repository)) throw new Error(`${at}: "repository" must be owner/name`);
    if (seen.has(r.repository)) throw new Error(`${at}: listed twice`);
    seen.add(r.repository);
    if (typeof r.name !== "string" || !r.name) throw new Error(`${at}: "name" is required`);
    if (!KINDS.includes(r.kind)) throw new Error(`${at}: "kind" must be ${KINDS.join(" or ")}`);
    if (r.kind === "plug-in" && !MCPS.includes(r.mcp)) throw new Error(`${at}: "mcp" must be ${MCPS.join(" or ")}`);
    if (r.kind !== "plug-in" && "mcp" in r) throw new Error(`${at}: "mcp" is for plug-ins only`);
    if (typeof r.description !== "string" || !r.description) throw new Error(`${at}: "description" is required`);
  }
  return raw as Repository[];
}

function loadRepositories(kind?: Kind): Repository[] {
  const all = checkRepositories(JSON.parse(fs.readFileSync(FILE, "utf8")));
  return kind ? all.filter((r) => r.kind === kind) : all;
}

export { checkRepositories, loadRepositories };
