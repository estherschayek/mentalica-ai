'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Language, translations, rtlLanguages } from '@/lib/login/translations';
import { isLoggedInClient, markLoggedIn } from '@/lib/auth-flow';
import { readStoredUiLanguage, writeStoredUiLanguage } from '@/lib/ui-language';
import { sendLoginCode, verifyLoginCode } from '@/apis';
import { LanguageSelector } from '@/components/language-selector';
import { OtpInput } from '@/components/otp-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Mail, AlertCircle, Loader2 } from 'lucide-react';

type Step = 'email' | 'verification';

const EMAIL_STORAGE_KEY = 'mentalica_email';
const MAX_ATTEMPTS = 5;

export function EntryPage() {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>('en');
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [attempts, setAttempts] = useState(MAX_ATTEMPTS);
  const [isLoading, setIsLoading] = useState(false);
  const [codeExpiry, setCodeExpiry] = useState<Date | null>(null);
  const [timeLeft, setTimeLeft] = useState<string>('');

  const t = translations[language];
  const isRtl = rtlLanguages.includes(language);

  useEffect(() => {
    if (isLoggedInClient()) {
      router.replace('/chatbot');
    }
  }, [router]);

  // Load saved email and site UI language
  useEffect(() => {
    const savedEmail = localStorage.getItem(EMAIL_STORAGE_KEY);
    if (savedEmail) {
      setEmail(savedEmail);
    }
    setLanguage(readStoredUiLanguage());
  }, []);

  const handleUiLanguageChange = useCallback((lang: Language) => {
    setLanguage(lang);
    writeStoredUiLanguage(lang);
  }, []);

  // Timer for code expiry
  useEffect(() => {
    if (!codeExpiry) return;

    const interval = setInterval(() => {
      const now = new Date();
      const diff = codeExpiry.getTime() - now.getTime();
      
      if (diff <= 0) {
        setTimeLeft('');
        setCodeExpiry(null);
        return;
      }

      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${minutes}:${seconds.toString().padStart(2, '0')}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [codeExpiry]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSendCode = async () => {
    if (!validateEmail(email)) {
      setEmailError(t.invalidEmail);
      return;
    }

    setEmailError('');
    setIsLoading(true);

    localStorage.setItem(EMAIL_STORAGE_KEY, email);

    const res = await sendLoginCode(email.trim().toLowerCase());
    setIsLoading(false);

    if (!res.success || !res.data) {
      setEmailError(res.error || t.invalidEmail);
      return;
    }

    if (!res.data.userExists) {
      router.replace(
        `/registration?email=${encodeURIComponent(email.trim().toLowerCase())}`
      );
      return;
    }

    const seconds = res.data.expiresInSeconds ?? 600;
    setStep('verification');
    setAttempts(MAX_ATTEMPTS);
    setOtp('');
    setOtpError('');

    const expiry = new Date();
    expiry.setSeconds(expiry.getSeconds() + seconds);
    setCodeExpiry(expiry);
  };

  const handleVerifyCode = useCallback(async () => {
    if (otp.length !== 6) return;

    setIsLoading(true);
    setOtpError('');

    const res = await verifyLoginCode(email.trim().toLowerCase(), otp);

    if (res.success) {
      markLoggedIn();
      setIsLoading(false);
      router.replace('/chatbot');
      return;
    }

    setIsLoading(false);
    const newAttempts = attempts - 1;
    setAttempts(newAttempts);

    if (newAttempts === 0) {
      setOtpError(t.tooManyAttempts);
    } else {
      setOtpError(`${res.error || t.wrongCode} (${newAttempts} ${t.attemptsLeft})`);
    }
    setOtp('');
  }, [otp, attempts, t, email]);

  const handleResendCode = async () => {
    setIsLoading(true);
    setOtpError('');
    setOtp('');

    const res = await sendLoginCode(email.trim().toLowerCase());
    setIsLoading(false);

    if (!res.success || !res.data?.userExists) {
      setOtpError(res.error || t.wrongCode);
      return;
    }

    setAttempts(MAX_ATTEMPTS);
    const seconds = res.data.expiresInSeconds ?? 600;
    const expiry = new Date();
    expiry.setSeconds(expiry.getSeconds() + seconds);
    setCodeExpiry(expiry);
  };

  // Auto-verify when 6 digits entered
  useEffect(() => {
    if (otp.length === 6 && step === 'verification' && !isLoading && attempts > 0) {
      handleVerifyCode();
    }
  }, [otp, step, isLoading, attempts, handleVerifyCode]);

  const maskEmail = (email: string): string => {
    const [local, domain] = email.split('@');
    if (local.length <= 3) return email;
    return `${local.slice(0, 3)}${'*'.repeat(Math.min(local.length - 3, 5))}@${domain}`;
  };

  return (
    <div 
      className="min-h-screen flex flex-col relative overflow-hidden"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Solid background */}
      <div className="absolute inset-0 bg-[#8E39A9]" />
      
      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#7B2D9466] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#40E0D04D] rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#6B25904D] rounded-full blur-2xl" />

      {/* Header with language selector */}
      <header className="relative w-full p-4 flex justify-end">
        <LanguageSelector
          currentLanguage={language}
          onLanguageChange={handleUiLanguageChange}
        />
      </header>

      {/* Main content */}
      <main className="relative flex-1 flex items-center justify-center px-4 pb-16">
        <div className="w-full max-w-md">
          {/* Logo/Brand */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 text-balance">
              {t.welcome}
            </h1>
            <p className="text-white/90 text-lg font-medium">{t.subtitle}</p>
          </div>

          {/* Card */}
          <div className="bg-card/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-border/50 shadow-xl shadow-primary/5">
            {/* Email Step */}
            {step === 'email' && (
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-black font-medium">
                    {t.enterEmail}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <Mail className={cn(
                      "absolute top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground",
                      isRtl ? "right-3" : "left-3"
                    )} />
                    <Input
                      type="email"
                      placeholder={t.emailPlaceholder}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setEmailError('');
                      }}
                      className={cn(
                        "h-12 bg-input border-border text-foreground placeholder:text-muted-foreground",
                        isRtl ? "pr-10 pl-4 text-right" : "pl-10 pr-4",
                        emailError && "border-destructive"
                      )}
                      disabled={isLoading}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendCode()}
                    />
                  </div>

                  {emailError && (
                    <div className="flex items-center gap-2 text-destructive text-sm">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{emailError}</span>
                    </div>
                  )}

                  <Button
                    onClick={handleSendCode}
                    disabled={isLoading || !email}
                    className="w-full h-12 bg-[#1A7E96] text-white hover:bg-[#156a7f] font-medium shadow-md shadow-[#1A7E96]/30 transition-all hover:shadow-lg hover:shadow-[#1A7E96]/40"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin me-2" />
                        {t.sending}
                      </>
                    ) : (
                      t.sendCode
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* Verification Step */}
            {step === 'verification' && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-muted-foreground">
                    {t.codeSentTo}
                  </p>
                  <p className="text-foreground font-medium">
                    {maskEmail(email)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t.codeExpires}
                    {timeLeft && (
                      <span className="ms-2 text-primary font-mono">({timeLeft})</span>
                    )}
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-center text-foreground font-medium">
                    {t.enterCode}
                  </p>
                  
                  <OtpInput
                    value={otp}
                    onChange={setOtp}
                    disabled={isLoading || attempts === 0}
                    error={!!otpError}
                    isRtl={isRtl}
                  />

                  {otpError && (
                    <div className="flex items-center justify-center gap-2 text-destructive text-sm">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{otpError}</span>
                    </div>
                  )}

                  {isLoading && (
                    <div className="flex items-center justify-center gap-2 text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{t.verifying}</span>
                    </div>
                  )}

                  <Button
                    onClick={handleResendCode}
                    disabled={isLoading}
                    className="w-full h-12 bg-[#1A7E96] text-white hover:bg-[#156a7f] font-medium shadow-md shadow-[#1A7E96]/30 transition-all hover:shadow-lg hover:shadow-[#1A7E96]/40"
                  >
                    {t.resendCode}
                  </Button>
                </div>
              </div>
            )}

          </div>

        </div>
      </main>
    </div>
  );
}
