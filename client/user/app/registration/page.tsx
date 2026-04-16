"use client";

import { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LanguageProvider, useLanguage } from "@/contexts/language-context";
import { TopBanner } from "@/components/registration/top-banner";
import { RegistrationForm } from "@/components/registration/registration-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { isRegisteredClient } from "@/lib/auth-flow";
import { Shield, Users, Sparkles } from "lucide-react";

function RegistrationContent() {
  const router = useRouter();
  const { t, dir } = useLanguage();

  useEffect(() => {
    if (isRegisteredClient()) {
      router.replace("/login");
    }
  }, [router]);

  if (!t) return null;

  return (
    <div className="min-h-screen flex flex-col bg-background" dir={dir}>
      {/* Top Banner */}
      <TopBanner />

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 lg:py-12">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Branding & Features */}
          <div className="hidden lg:flex flex-col gap-8 order-1">
            {/* Logo & Brand */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#8E39A9" }}>
                <span className="text-2xl font-bold text-white">M</span>
              </div>
              <span className="text-2xl font-bold text-foreground">Mentalica AI</span>
            </div>

            {/* Tagline */}
            <div>
              <h1 className="text-4xl font-bold text-foreground leading-tight text-balance">
                {t.banner?.tagline}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                {t.registration?.subtitle}
              </p>
            </div>

            {/* Features */}
            <div className="grid gap-4">
              <FeatureCard
                icon={<Shield className="h-5 w-5" style={{ color: "#8E39A9" }} />}
                title={t.registration?.featurePrivate || ""}
                description={t.registration?.featurePrivateDesc || ""}
              />
              <FeatureCard
                icon={<Users className="h-5 w-5" style={{ color: "#8E39A9" }} />}
                title={t.registration?.featureCommunity || ""}
                description={t.registration?.featureCommunityDesc || ""}
              />
              <FeatureCard
                icon={<Sparkles className="h-5 w-5" style={{ color: "#8E39A9" }} />}
                title={t.registration?.featureAI || ""}
                description={t.registration?.featureAIDesc || ""}
              />
            </div>
          </div>

          {/* Right Side - Registration Form */}
          <div className="order-2 w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
            {/* Mobile Logo */}
            <div className="flex lg:hidden items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#8E39A9" }}>
                <span className="text-xl font-bold text-white">M</span>
              </div>
              <span className="text-xl font-bold text-foreground">Mentalica AI</span>
            </div>

            <Card className="border-border/50 shadow-lg">
              <CardHeader className="space-y-2 pb-4 text-center">
                <CardTitle className="text-xl sm:text-2xl font-bold">{t.registration?.title}</CardTitle>
                <p className="text-sm sm:text-base font-medium text-foreground">
                  {t.registration?.privacyMessage}
                </p>
                <CardDescription className="text-xs sm:text-sm text-muted-foreground">
                  {t.registration?.subtitle}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RegistrationFormWithEmail />
              </CardContent>
            </Card>

            {/* Trust Badges */}
            <div className="flex items-center justify-center gap-6 mt-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Shield className="h-4 w-4" />
                <span>256-bit SSL</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>HIPAA Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-muted-foreground border-t border-border/50">
        <p>&copy; {new Date().getFullYear()} Mentalica AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50">
      <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: "rgba(142, 57, 169, 0.1)" }}>
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

function RegistrationFormWithEmail() {
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email") ?? "";
  const initialEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailParam)
    ? emailParam.trim().toLowerCase()
    : "";
  return <RegistrationForm key={initialEmail || "no-email"} initialEmail={initialEmail} />;
}

export default function RegistrationPage() {
  return (
    <LanguageProvider>
      <Suspense fallback={null}>
        <RegistrationContent />
      </Suspense>
    </LanguageProvider>
  );
}
