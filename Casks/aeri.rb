cask "aeri" do
  arch arm: "aarch64", intel: "x86_64"

  version "0.5.2"
  sha256 arm:   "424fc2e160cabca167e5b6f95d5d2536c56c69966ab360326e90a538679faea9",
         intel: "f7b7d589334aa64bc813efb08c5de44934372b55a81a0ec0a1b5de07d69b6f1e"

  url "https://github.com/grapedjuice/ytm-rs/releases/download/v#{version}/aeri-setup-#{version}-macos-#{arch}.dmg"
  name "Aeri"
  desc "Fast, native YouTube Music desktop app"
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
