import { PLAY_STORE_URL, WEB_CHAT_URL } from "./seo";

// Where /invite sends a visitor. Android phones open the Play Store listing
// (Android hands a play.google.com link to the Play Store app). There is no
// iPhone app yet, so iPhones, computers and anything we cannot read go to
// AbabilX Chat on the web, which offers the app and the desktop download.
const PLAY_STORE_INVITE = `${PLAY_STORE_URL}&referrer=utm_source%3Dinvite`;

export function inviteTarget(userAgent: string | null | undefined): string {
  const isAndroid = /android/i.test(userAgent ?? "");
  return isAndroid ? PLAY_STORE_INVITE : WEB_CHAT_URL;
}
