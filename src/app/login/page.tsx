"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { getFirebaseClient } from "@/lib/firebase/client";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { auth } = getFirebaseClient();
    if (!auth) {
      setError("Authentication is not configured. Please add Firebase credentials.");
      setLoading(false);
      return;
    }
    try {
      if (mode === "login") {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      router.push("/dashboard");
    } catch (err) {
      const msg = (err as { message?: string }).message ?? "Authentication failed";
      setError(msg.replace("Firebase: ", "").replace(/ \(auth\/[^)]+\)\.?/g, ""));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    setError("");
    const { auth } = getFirebaseClient();
    if (!auth) {
      setError("Authentication is not configured. Please add Firebase credentials.");
      setLoading(false);
      return;
    }
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      router.push("/dashboard");
    } catch (err) {
      setError((err as { message?: string }).message ?? "Google sign-in failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center space-y-3">
          <div className="text-5xl">☯</div>
          <h1 className="text-2xl font-bold text-gold">
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-gold/50 text-sm">
            {mode === "login"
              ? "Sign in to access your saved destiny charts"
              : "Save and revisit your destiny charts anytime"}
          </p>
        </div>

        <div className="gold-border rounded-2xl p-6 bg-ink-50 space-y-4">
          {/* Google */}
          <button
            onClick={handleGoogle}
            disabled={loading}
            className="w-full py-3 rounded-full border border-gold/30 text-gold hover:border-gold hover:bg-gold/5 transition-colors flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <span className="text-lg">G</span>
            Continue with Google
          </button>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-gold/10" />
            <span className="text-gold/30 text-xs">or</span>
            <div className="h-px flex-1 bg-gold/10" />
          </div>

          {/* Email form */}
          <form onSubmit={handleEmailAuth} className="space-y-4">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-ink border border-gold/20 rounded-lg px-4 py-3 text-gold placeholder:text-gold/20 focus:outline-none focus:border-gold/60 transition-colors"
            />
            <input
              type="password"
              placeholder="Password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full bg-ink border border-gold/20 rounded-lg px-4 py-3 text-gold placeholder:text-gold/20 focus:outline-none focus:border-gold/60 transition-colors"
            />
            {error && <p className="text-cinnabar text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full bg-gold text-ink font-bold hover:bg-gold-light transition-colors disabled:opacity-50"
            >
              {loading ? "..." : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <p className="text-center text-gold/40 text-sm">
            {mode === "login" ? (
              <>
                No account?{" "}
                <button onClick={() => setMode("register")} className="text-gold/70 hover:text-gold underline">
                  Register
                </button>
              </>
            ) : (
              <>
                Have an account?{" "}
                <button onClick={() => setMode("login")} className="text-gold/70 hover:text-gold underline">
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>

        <p className="text-center">
          <Link href="/reading" className="text-gold/30 text-xs hover:text-gold/60 transition-colors">
            ← Continue without account
          </Link>
        </p>
      </div>
    </div>
  );
}
