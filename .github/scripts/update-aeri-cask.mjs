import { readFile, writeFile } from "node:fs/promises";

const caskFile = "Casks/aeri.rb";
const version = process.argv[2];

if (!/^[0-9]+(?:\.[0-9]+)*$/.test(version ?? "")) {
  throw new Error("Usage: node .github/scripts/update-aeri-cask.mjs <version>");
}

const releaseUrl = `https://api.github.com/repos/grapedjuice/ytm-rs/releases/tags/v${version}`;
const response = await fetch(releaseUrl, {
  headers: {
    Accept: "application/vnd.github+json",
    "User-Agent": "patrickpichler-homebrew-tap-renovate",
    "X-GitHub-Api-Version": "2022-11-28",
  },
});

if (!response.ok) {
  throw new Error(`Failed to fetch Aeri ${version}: ${response.status} ${response.statusText}`);
}

const release = await response.json();
if (release.draft || release.prerelease) {
  throw new Error(`Aeri ${version} is not a stable release`);
}

let cask = await readFile(caskFile, "utf8");
if (!cask.includes(`version "${version}"`)) {
  throw new Error(`${caskFile} does not contain version ${version}`);
}

for (const [caskArch, assetArch] of [["arm", "aarch64"], ["intel", "x86_64"]]) {
  const assetName = `aeri-setup-${version}-macos-${assetArch}.dmg`;
  const asset = release.assets?.find((candidate) => candidate.name === assetName);
  const digest = asset?.digest?.match(/^sha256:([a-f0-9]{64})$/)?.[1];

  if (!digest) {
    throw new Error(`Release asset ${assetName} has no SHA-256 digest`);
  }

  const checksumPattern = new RegExp(`(^\\s*(?:sha256\\s+)?${caskArch}:\\s*")[a-f0-9]{64}(".*$)`, "m");
  if (!checksumPattern.test(cask)) {
    throw new Error(`Could not find the ${caskArch} checksum in ${caskFile}`);
  }

  cask = cask.replace(checksumPattern, (_, prefix, suffix) => `${prefix}${digest}${suffix}`);
}

await writeFile(caskFile, cask);
