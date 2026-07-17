import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { User, Mail, Phone, Lock, MapPin, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/signup")({
  component: Signup,
});

function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [address, setAddress] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const userLoggedIn = localStorage.getItem("userLoggedIn");
    if (userLoggedIn) {
      navigate({ to: "/account" });
    }
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword || !address) {
      toast.error("Please fill in all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    const phoneRegex = /^[0-9\-\+\(\)\s]{10,}$/;
    if (!phoneRegex.test(phone)) {
      toast.error("Please enter a valid phone number (min 10 digits)");
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      toast.error("Password must be at least 8 characters with uppercase, lowercase, and numbers");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!agree) {
      toast.error("You must agree to the terms and conditions");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      const userData = {
        firstName,
        lastName,
        email,
        phone,
        address,
        signupDate: new Date().toLocaleString(),
      };

      // Store in localStorage
      localStorage.setItem("userData", JSON.stringify(userData));
      localStorage.setItem("userLoggedIn", JSON.stringify(userData));

      toast.success("✓ Account created successfully! Redirecting...");

      setTimeout(() => {
        navigate({ to: "/account" });
      }, 1000);
    }, 1200);
  };

  return (
    <main className="relative flex min-h-[100svh] w-full flex-col justify-center bg-ink text-bone px-4 py-12 md:px-6">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-lime/10 to-transparent blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-[520px]">
        {/* Header Logo */}
        <div className="mb-6 text-center">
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
            <h2 className="font-display text-2xl font-bold tracking-tight">Create Account</h2>
            <p className="mt-1 text-sm text-bone/65">Sign up to get advanced parcel tracking, email updates, and statements.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="firstName" className="mono-tag text-[0.65rem] block">
                  First Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bone/40" />
                  <input
                    id="firstName"
                    type="text"
                    placeholder="John"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 pl-10 pr-3 font-sans text-sm text-bone placeholder:text-bone/30 focus:border-lime focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="lastName" className="mono-tag text-[0.65rem] block">
                  Last Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bone/40" />
                  <input
                    id="lastName"
                    type="text"
                    placeholder="Doe"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 pl-10 pr-3 font-sans text-sm text-bone placeholder:text-bone/30 focus:border-lime focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="mono-tag text-[0.65rem] block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bone/40" />
                <input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 pl-10 pr-3 font-sans text-sm text-bone placeholder:text-bone/30 focus:border-lime focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="phone" className="mono-tag text-[0.65rem] block">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bone/40" />
                <input
                  id="phone"
                  type="tel"
                  placeholder="03001234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 pl-10 pr-3 font-sans text-sm text-bone placeholder:text-bone/30 focus:border-lime focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="password font-mono" className="mono-tag text-[0.65rem] block">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bone/40" />
                  <input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 pl-10 pr-3 font-sans text-sm text-bone placeholder:text-bone/30 focus:border-lime focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="confirmPassword" className="mono-tag text-[0.65rem] block">
                  Confirm
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bone/40" />
                  <input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 pl-10 pr-3 font-sans text-sm text-bone placeholder:text-bone/30 focus:border-lime focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="address" className="mono-tag text-[0.65rem] block">
                Shipping Address
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-10 h-4 w-4 text-bone/40" />
                <textarea
                  id="address"
                  rows={2}
                  placeholder="Enter full shipping / billing address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-xl border border-bone/15 bg-ink/50 py-3 pl-10 pr-3 font-sans text-sm text-bone placeholder:text-bone/30 focus:border-lime focus:outline-none transition-colors resize-none"
                  required
                />
              </div>
            </div>

            <div className="flex items-start gap-2.5 py-1">
              <input
                id="agree"
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-bone/20 bg-ink-soft text-lime focus:ring-0 focus:ring-offset-0 focus:outline-none accent-lime cursor-pointer"
                required
              />
              <label htmlFor="agree" className="text-xs text-bone/70 select-none cursor-pointer leading-normal">
                I agree to the{" "}
                <a href="#" onClick={(e) => { e.preventDefault(); toast.info("Terms placeholder clicked."); }} className="text-lime hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" onClick={(e) => { e.preventDefault(); toast.info("Privacy placeholder clicked."); }} className="text-lime hover:underline">
                  Privacy Policy
                </a>.
              </label>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full justify-center rounded-xl bg-lime hover:bg-lime/90 text-ink py-6 font-medium transition-transform duration-200 active:scale-[0.98] mt-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />
                  Creating account...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <UserPlus className="h-4 w-4" />
                  Create Account
                </span>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-bone/60">
            Already have an account?{" "}
            <Link to="/login" className="text-lime hover:underline font-medium">
              Login here
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
