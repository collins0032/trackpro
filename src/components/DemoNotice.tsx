import { useEffect, useState } from "react";
import { isDemoNoticeDisabled, isAdminEmail } from "@/lib/demoNotice";

/**
 * Full-screen "demo website" warning overlay.
 *
 * Shows once per page-load for visitors. It is permanently disabled when an
 * admin logs in (see lib/demoNotice.ts). The close button just dismisses the
 * overlay for the current session.
 */
export function DemoNotice() {
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    // Skip rendering entirely when an admin has already disabled the notice,
    // or when the currently logged-in user is an admin.
    if (isDemoNoticeDisabled()) {
      setDisabled(true);
      return;
    }

    try {
      const raw = localStorage.getItem("userLoggedIn");
      if (raw) {
        const user = JSON.parse(raw) as { email?: string };
        if (isAdminEmail(user.email)) {
          setDisabled(true);
        }
      }
    } catch {
      /* ignore malformed stored data */
    }
  }, []);

  if (disabled) return null;

  return (
    <div
      id="demo-notice-overlay"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.78)",
        zIndex: 999999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        backdropFilter: "blur(5px)",
      }}
      role="presentation"
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-label="Demo website notice"
        style={{
          background: "#fff",
          width: "100%",
          maxWidth: 400,
          borderRadius: 14,
          overflow: "hidden",
          textAlign: "center",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          boxShadow: "0 20px 60px rgba(0,0,0,.4)",
          animation: "demoWarningPop .3s ease-out",
        }}
      >
        <div
          style={{
            background: "#dc2626",
            color: "#fff",
            padding: "12px 16px",
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          ⚠ DEMO WEBSITE ONLY
        </div>
        <div style={{ padding: "26px 22px 22px" }}>
          <div
            style={{
              width: 58,
              height: 58,
              margin: "0 auto 16px",
              borderRadius: "50%",
              background: "#fef2f2",
              border: "2px solid #dc2626",
              color: "#dc2626",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 900,
            }}
          >
            !
          </div>
          <h2
            style={{
              margin: "0 0 12px",
              fontSize: 21,
              fontWeight: 800,
              color: "#991b1b",
            }}
          >
            THIS IS NOT A LIVE WEBSITE
          </h2>
          <p
            style={{
              margin: "0 0 20px",
              fontSize: 14,
              lineHeight: 1.6,
              color: "#374151",
            }}
          >
            This is a demo website for testing and viewing purposes only. It is
            NOT a live website. Please do not use it for real business,
            payments, transactions, or personal information.
          </p>
          <div
            style={{
              background: "#fef2f2",
              color: "#991b1b",
              padding: "11px 12px",
              borderRadius: 7,
              marginBottom: 20,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            Do not enter real personal or financial information.
          </div>
          <button
            id="demo-notice-close"
            onClick={() => setDisabled(true)}
            style={{
              width: "100%",
              background: "#dc2626",
              color: "#fff",
              border: 0,
              padding: "13px 18px",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 800,
              transition: ".2s",
            }}
          >
            I UNDERSTAND — CONTINUE
          </button>
        </div>
      </div>
      <style>{`@keyframes demoWarningPop{0%{opacity:0;transform:scale(.9)}100%{opacity:1;transform:scale(1)}}#demo-notice-close:hover{background:#b91c1c!important}`}</style>
    </div>
  );
}
