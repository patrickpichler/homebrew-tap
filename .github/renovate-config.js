module.exports = {
  platform: "github",
  repositories: ["patrickpichler/homebrew-tap"],
  onboarding: false,
  requireConfig: "optional",
  branchPrefix: "renovate-github-action/",
  enabledManagers: ["custom.regex"],
  automerge: true,
  platformAutomerge: true,
  labels: ["pr-pull"],
  allowedCommands: [
    "^node \\.github/scripts/update-aeri-cask\\.mjs [0-9]+(?:\\.[0-9]+)*$",
  ],
  postUpgradeTasks: {
    commands: ["node .github/scripts/update-aeri-cask.mjs {{{newVersion}}}"],
    fileFilters: ["Casks/aeri.rb"],
    executionMode: "update",
  },
  customManagers: [
    {
      customType: "regex",
      managerFilePatterns: ["/^Casks/aeri\\.rb$/"],
      matchStrings: [
        "version \"(?<currentValue>[0-9]+(?:\\.[0-9]+)*)\"",
      ],
      packageNameTemplate: "grapedjuice/ytm-rs",
      depNameTemplate: "Aeri",
      datasourceTemplate: "github-releases",
      extractVersionTemplate: "^v(?<version>.*)$",
      versioningTemplate: "semver",
    },
  ],
  packageRules: [
    {
      matchPackageNames: ["grapedjuice/ytm-rs"],
      allowedVersions: "/^[0-9]+(?:\\.[0-9]+)*$/",
    },
  ],
};
