/**
 * Demo-notice popup helpers.
 *
 * The demo warning overlay shows on the site until a user logs in as an admin,
 * at which point the popup is permanently disabled for that browser.
 *
 * The localStorage key `demoNoticeDisabled` is set to "true" once an admin
 * logs in. Edit `ADMIN_EMAILS` to control which addresses count as admin.
 */

const DEMO_NOTICE_KEY = "demoNoticeDisabled";

/** Addresses that are treated as admins. Logging in with one hides the popup. */
const ADMIN_EMAILS = new Set<string>([
  "admin@trackpro.com",
]);

function normalizeEmail(email?: string | null): string {
  return (email ?? "").trim().toLowerCase();
}

/** True when the given email belongs to an admin. */
export function isAdminEmail(email?: string | null): boolean {
  return ADMIN_EMAILS.has(normalizeEmail(email));
}

/** Permanently disable the demo popup for this browser. */
export function disableDemoNotice(): void {
  try {
    localStorage.setItem(DEMO_NOTICE_KEY, "true");
  } catch {
    /* storage unavailable — ignore */
  }
}

/** True when the demo popup should be hidden (already disabled). */
export function isDemoNoticeDisabled(): boolean {
  try {
    return localStorage.getItem(DEMO_NOTICE_KEY) === "true";
  } catch {
    return false;
  }
}
