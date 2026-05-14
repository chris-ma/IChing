"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";

export function Header() {
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-gold/10 bg-ink/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl group-hover:animate-spin-slow transition-all">☯</span>
          <span className="text-gold font-bold tracking-wider text-sm sm:text-base">
            易 Destiny Chart
          </span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link href="/reading" className="text-gold/60 hover:text-gold text-sm transition-colors">
            New Reading
          </Link>
          {user ? (
            <>
              <Link href="/dashboard" className="text-gold/60 hover:text-gold text-sm transition-colors">
                My Charts
              </Link>
              <button
                onClick={signOut}
                className="text-xs text-gold/40 hover:text-gold/70 transition-colors"
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="text-xs px-3 py-1 rounded-full border border-gold/30 text-gold/60 hover:border-gold hover:text-gold transition-all"
            >
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
