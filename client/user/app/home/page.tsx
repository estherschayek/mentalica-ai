"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchCurrentUser, logout } from "@/apis/auth";
import { markLoggedIn, clearLoggedInClient, clearRegisteredClient } from "@/lib/auth-flow";
import { persistUserPublic, readPersistedUser } from "@/lib/current-session";
import type { UserPublic } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserPublic | null>(() => readPersistedUser());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await fetchCurrentUser();
      if (cancelled) return;
      setLoading(false);
      if (!res.success || !res.data) {
        setError(res.error ?? "Session expired");
        clearLoggedInClient();
        router.replace("/login");
        return;
      }
      persistUserPublic(res.data);
      markLoggedIn();
      setUser(res.data);
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" aria-hidden />
      </div>
    );
  }

  if (error || !user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-background">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 shadow-sm text-center space-y-4">
        <h1 className="text-2xl font-semibold text-foreground">Welcome, {user.firstName}</h1>
        <p className="text-muted-foreground text-sm">
          This is your personal space. More features will appear here soon.
        </p>
        <p className="text-xs text-muted-foreground break-all">{user.email}</p>
        <div className="flex flex-row gap-2 sm:gap-3 w-full pt-1">
          <Button
            asChild
            className="flex-1 min-w-0 h-9 text-sm px-3 sm:px-4 bg-[#8E39A9] text-white hover:bg-[#762d8c] font-medium shadow-sm shadow-[#8E39A9]/30 transition-all hover:shadow-md hover:shadow-[#8E39A9]/40"
          >
            <a href="/whatsapp-group">Group Chat</a>
          </Button>
          <Button
            type="button"
            className="flex-1 min-w-0 h-9 text-sm px-3 sm:px-4 bg-[#8E39A9] text-white hover:bg-[#762d8c] font-medium shadow-sm shadow-[#8E39A9]/30 transition-all hover:shadow-md hover:shadow-[#8E39A9]/40"
            onClick={async () => {
              await logout();
              clearLoggedInClient();
              clearRegisteredClient();
              router.replace("/login");
            }}
          >
            Sign out
          </Button>
        </div>
      </div>
    </div>
  );
}
