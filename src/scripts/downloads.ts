import { LINKS } from "../data/links";

export type Os = "macOS" | "Windows" | "Linux";
type Installer = "macArm" | "macIntel" | "windows" | "deb" | "rpm";

const ASSET_SUFFIXES: Record<Installer, string> = {
  macArm: "-arm64.dmg",
  macIntel: "-x64.dmg",
  windows: ".Setup.exe",
  deb: "_amd64.deb",
  rpm: ".x86_64.rpm",
};

interface UserAgentData {
  platform: string;
  getHighEntropyValues(hints: string[]): Promise<{ architecture?: string }>;
}

const { userAgent, maxTouchPoints } = navigator;
const { userAgentData } = navigator as Navigator & { userAgentData?: UserAgentData };
const platform = userAgentData?.platform || userAgent;

export function detectOs(): Os | undefined {
  if (/android|iphone|ipad/i.test(platform)) return undefined;
  if (/win/i.test(platform)) return "Windows";
  if (/linux|x11|chrom(e|ium) os/i.test(platform)) return "Linux";
  // iPadOS Safari identifies itself as a Mac.
  if (/macintosh|macos/i.test(platform) && maxTouchPoints <= 1) return "macOS";
  return undefined;
}

export async function detectInstaller(os: Os): Promise<Installer | undefined> {
  const hints = await userAgentData?.getHighEntropyValues(["architecture"]).catch(() => undefined);
  const architecture = hints?.architecture;

  if (os === "Windows") return "windows";
  // Every Mac says "Intel" in its user agent; only Chromium's hint tells them apart.
  if (os === "macOS") return architecture === "x86" ? "macIntel" : "macArm";
  if (architecture === "arm" || /aarch64|armv/i.test(userAgent)) return undefined;
  return /fedora|red hat|suse/i.test(userAgent) ? "rpm" : "deb";
}

export async function fetchInstallerUrls(): Promise<Partial<Record<Installer, string>>> {
  const response = await fetch(LINKS.latestRelease);
  if (!response.ok) return {};
  const { assets }: { assets: { name: string; browser_download_url: string }[] } =
    await response.json();
  return Object.fromEntries(
    Object.entries(ASSET_SUFFIXES).map(([installer, suffix]) => [
      installer,
      assets.find(({ name }) => name.endsWith(suffix))?.browser_download_url,
    ]),
  );
}
