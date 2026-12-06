import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Mail, Lock, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isAdminEmail, disableDemoNotice } from "@/lib/demoNotice";

export const Route = createFileRoute("/login")({
  component: Login,
});

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const userLoggedIn = localStorage.getItem("userLoggedIn");
    if (userLoggedIn) {
      navigate({ to: "/account" });
    }

    // Check remember me email
    const savedEmail = localStorage.getItem("rememberMe");
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      const userData = {
        email,
        loginTime: new Date().toLocaleString(),
      };

      if (rememberMe) {
        localStorage.setItem("rememberMe", email);
      } else {
        localStorage.removeItem("rememberMe");
      }

      localStorage.setItem("userLoggedIn", JSON.stringify(userData));

      // Disable the demo-website popup when the logged-in user is an admin.
      if (isAdminEmail(email)) {
        disableDemoNotice();
      }

      toast.success("✓ Login successful! Redirecting...");

      setTimeout(() => {
        navigate({ to: "/account" });
      }, 1000);
    }, 1200);
  };

  const handleSocialLogin = (provider: string) => {
    toast.info(`${provider} login integration is not configured.`);
  };

  return (
    <main className="relative flex min-h-[100svh] w-full flex-col justify-center bg-ink text-bone px-4 py-12 md:px-6">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-lime/10 to-transparent blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-[460px]">
        {/* Header Logo */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2 font-display text-2xl tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-sm bg-lime text-ink">
              <svg viewBox="0 0 12 12" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M1 3.5 6 1l5 2.5M1 3.5v5L6 11m-5-7.5L6 6m0 5V6m0 0 5-2.5m0 0v5L6 11" />
              </svg>
            </span>
            <span className="font-bold">TrackPro</span>
          </Link>
          <p className="mt-3 text-sm text-bone/60"> live parcel tracking & dashboard </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-bone/10 bg-ink-soft/40 p-6 shadow-2xl backdrop-blur-md md:p-8">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold tracking-tight">Welcome Back</h2>
            <p className="mt-1 text-sm text-bone/65">Login to access your tracked shipments and settings.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="email" className="mono-tag text-[0.7rem] block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-bone/40" />
                <input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3.5 pl-12 pr-4 font-sans text-sm text-bone placeholder:text-bone/35 focus:border-lime focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="mono-tag text-[0.7rem] block">
                  Password
                </label>
                <a href="#" onClick={(e) => { e.preventDefault(); toast.info("Password reset placeholder triggered."); }} className="text-xs text-lime hover:underline">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-bone/40" />
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3.5 pl-12 pr-4 font-sans text-sm text-bone placeholder:text-bone/35 focus:border-lime focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between py-1">
              <label className="flex items-center gap-2.5 text-sm cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-bone/20 bg-ink-soft text-lime focus:ring-0 focus:ring-offset-0 focus:outline-none accent-lime"
                />
                <span className="text-sm text-bone/70">Remember me</span>
              </label>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full justify-center rounded-xl bg-lime hover:bg-lime/90 text-ink py-6 font-medium transition-transform duration-200 active:scale-[0.98]"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />
                  Logging in...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" />
                  Login to Account
                </span>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6 flex items-center justify-center">
            <span className="absolute inset-x-0 h-px bg-bone/10" />
            <span className="relative bg-ink-soft px-3 text-xs uppercase tracking-wider text-bone/40">or</span>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleSocialLogin("Google")}
              className="flex items-center justify-center gap-2 rounded-xl border border-bone/10 bg-ink/30 py-3 text-sm text-bone/80 transition-colors hover:bg-bone/5 hover:text-bone cursor-pointer"
            >
              <span>🔐</span> Google
            </button>
            <button
              onClick={() => handleSocialLogin("Facebook")}
              className="flex items-center justify-center gap-2 rounded-xl border border-bone/10 bg-ink/30 py-3 text-sm text-bone/80 transition-colors hover:bg-bone/5 hover:text-bone cursor-pointer"
            >
              <span className="font-bold text-sky-500">f</span> Facebook
            </button>
          </div>

          <div className="mt-8 text-center text-sm text-bone/60">
            Don't have an account?{" "}
            <Link to="/signup" className="text-lime hover:underline font-medium">
              Sign up here
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
