"use client";

import { TopBanner } from "@/components/top-banner";
import { RegistrationProfileContent } from "@/components/registration/profile-content";
import { useLocale } from "@/components/locale-provider";
import { ClipboardList } from "lucide-react";

export default function RegistrationPage() {
  const { t } = useLocale();

  return (
    <>
      <TopBanner showMenu={false} />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10">
              <ClipboardList className="h-5.5 w-5.5 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground text-balance">
              {t.regTitle}
            </h2>
          </div>
          <RegistrationProfileContent />
        </div>
      </main>
    </>
  );
}
