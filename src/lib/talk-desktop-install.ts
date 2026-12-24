// These match the server's defaults in ababilx-server/config/desktop_version.go; change both together.
const TALK_DESKTOP_INSTALL_BASE = "https://raw.githubusercontent.com/AbabilX/ababilxdesktop/main";

export const TALK_DESKTOP_MAC_INSTALL_CMD = `curl -fsSL ${TALK_DESKTOP_INSTALL_BASE}/install.sh | bash`;
export const TALK_DESKTOP_WIN_INSTALL_CMD = `irm ${TALK_DESKTOP_INSTALL_BASE}/install.ps1 | iex`;
