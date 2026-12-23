cask "aeri" do
  arch arm: "aarch64", intel: "x86_64"

  version "0.5.0"
  sha256 arm:   "ac4b9f366f5e7123ff9b8ebe49289b5cf3dc69c969d440acc702e5889522bd5c",
         intel: "67b50d2cb84a1c4724649c40d4fed12b77bfdd306ed26f141cb4c802479baaed"

  url "https://github.com/grapedjuice/ytm-rs/releases/download/v#{version}/aeri-setup-#{version}-macos-#{arch}.dmg"
  name "Aeri"
  desc "Fast, native YouTube Music desktop app."
  homepage "https://aerimusic.app/"

  livecheck do
    url :url
    strategy :github_latest
  end

  auto_updates true
  depends_on :macos

  app "ytm-rs.app"

  postflight_steps do
    system_command "/usr/bin/xattr",
                   args: ["-dr", "com.apple.quarantine", "#{appdir}/ytm-rs.app"],
                   sudo: false
  end
end
