"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import { SavedProfile } from "@/types/reading";
import { ElementBadge } from "@/components/ui/ElementBadge";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Element } from "@/types/bazi";

export default function DashboardPage() {
  const { user, loading: authLoading, getIdToken } = useAuth();
  const router = useRouter();
  const [profiles, setProfiles] = useState<SavedProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    const fetchProfiles = async () => {
      try {
        const token = await getIdToken();
        const res = await fetch("/api/get-profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setProfiles(data);
        }
      } catch {
        // fail silently
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, [user, getIdToken]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this reading permanently?")) return;
    setDeleting(id);
    try {
      const token = await getIdToken();
      await fetch(`/api/get-profile?readingId=${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfiles((prev) => prev.filter((p) => p.id !== id));
    } catch {
      // fail silently
    } finally {
      setDeleting(null);
    }
  };

  const handleView = async (id: string) => {
    try {
      const token = await getIdToken();
      const res = await fetch(`/api/get-profile?readingId=${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const reading = await res.json();
        sessionStorage.setItem("currentReading", JSON.stringify(reading));
        router.push("/reading/result");
      }
    } catch {
      // fail silently
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-gold">My Destiny Charts</h1>
          <p className="text-gold/50 text-sm">Your saved BaZi readings</p>
        </div>
        <Link
          href="/reading"
          className="px-5 py-2 rounded-full bg-gold text-ink font-bold text-sm hover:bg-gold-light transition-colors"
        >
          + New Reading
        </Link>
      </div>

      {profiles.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <div className="text-6xl text-gold/20">☯</div>
          <p className="text-gold/40 text-lg">No saved readings yet</p>
          <Link
            href="/reading"
            className="inline-block px-8 py-3 rounded-full border border-gold/30 text-gold/70 hover:border-gold hover:text-gold transition-colors"
          >
            Create Your First Reading
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className="gold-border rounded-xl p-5 bg-ink-50 space-y-3 hover:border-gold/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-gold">{profile.profileName}</h3>
                  <p className="text-gold/40 text-xs">
                    {new Date(profile.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <span className="text-3xl">{profile.zodiacEmoji}</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-gold/70">
                <span>{profile.zodiacAnimal}</span>
                <span className="text-gold/30">·</span>
                <span>{profile.chineseYearName}</span>
                <span className="text-gold/30">·</span>
                <ElementBadge element={profile.dominantElement as Element} size="sm" />
              </div>

              <p className="text-gold/40 text-xs">Born {profile.gregorianDate}</p>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => handleView(profile.id)}
                  className="flex-1 py-2 rounded-lg bg-gold/10 border border-gold/20 text-gold/70 hover:bg-gold/20 hover:text-gold transition-colors text-sm"
                >
                  View Reading
                </button>
                <button
                  onClick={() => handleDelete(profile.id)}
                  disabled={deleting === profile.id}
                  className="px-3 py-2 rounded-lg border border-cinnabar/20 text-cinnabar/50 hover:bg-cinnabar/10 hover:text-cinnabar transition-colors text-sm disabled:opacity-30"
                >
                  {deleting === profile.id ? "..." : "Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
