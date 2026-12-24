import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../../", import.meta.url);
const config = JSON.parse(readFileSync(new URL(".oxlintrc.json", root), "utf8"));
const registry = JSON.parse(readFileSync(new URL("packages/resolver/registry.json", root), "utf8"));
config.overrides.push({
  files: ["packages/ui/docs/**/*.tsx", "packages/ui/src/*/example/**/*.tsx"],
  globals: Object.fromEntries(registry.map(([name]) => [name, "readonly"])),
});

// Oxlint resolves override globs relative to the config file.
const configFile = new URL(".oxlint-docs-" + randomUUID() + ".json", root);
writeFileSync(configFile, JSON.stringify(config), { flag: "wx" });
try {
  const executable = fileURLToPath(new URL("node_modules/oxlint/bin/oxlint", root));
  const cliArgs = process.argv.slice(2);
  const hasExplicitTarget = cliArgs.some(
    (arg, index) => !arg.startsWith("-") && cliArgs[index - 1] !== "--max-warnings" && cliArgs[index - 1] !== "--config",
  );
  const result = spawnSync(process.execPath, [
    executable, "--config", fileURLToPath(configFile), ...(hasExplicitTarget ? [] : ["."]), ...cliArgs,
  ], { cwd: fileURLToPath(root), stdio: "inherit" });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  unlinkSync(configFile);
}
