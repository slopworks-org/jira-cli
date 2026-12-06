// SPDX-FileCopyrightText: 2026 The Fisher Slopworks Co
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import assert from "node:assert/strict";
import { existsSync, lstatSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function tsFiles(): string[] {
  const rootFiles = readdirSync(ROOT)
    .filter((name) => name.endsWith(".ts"))
    .map((name) => join(ROOT, name));
  const srcFiles = readdirSync(join(ROOT, "src"))
    .filter((name) => name.endsWith(".ts"))
    .map((name) => join(ROOT, "src", name));
  return [...rootFiles, ...srcFiles];
}

test("package.json declares AGPL-3.0-or-later", () => {
  const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as {
    license?: string;
  };
  assert.equal(pkg.license, "AGPL-3.0-or-later");
});

test("agent instructions use AGENTS.md without CLAUDE.md or org-inherited files", () => {
  const agentsPath = join(ROOT, "AGENTS.md");
  assert.equal(lstatSync(agentsPath).isFile(), true);
  assert.equal(existsSync(join(ROOT, "CLAUDE.md")), false);
  for (const inherited of [
    "CODE_OF_CONDUCT.md",
    "SECURITY.md",
    "CONTRIBUTING.md",
  ]) {
    assert.equal(
      existsSync(join(ROOT, inherited)),
      false,
      `${inherited} is inherited org-wide from .github`,
    );
  }
});

test("every TypeScript file carries the AGPL-3.0-or-later SPDX header", () => {
  for (const file of tsFiles()) {
    const head = readFileSync(file, "utf8").split("\n").slice(0, 6).join("\n");
    assert.match(head, /SPDX-FileCopyrightText:/, `${file} missing copyright`);
    assert.match(
      head,
      /SPDX-License-Identifier: AGPL-3\.0-or-later/,
      `${file} missing AGPL-3.0-or-later SPDX header`,
    );
  }
});
