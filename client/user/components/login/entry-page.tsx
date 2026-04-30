'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Language, translations, rtlLanguages } from '@/lib/login/translations';
import { translations as regTranslations } from '@/lib/registration/translations';
import { LanguageSelector } from '@/components/login/language-selector';
import { OtpInput } from '@/components/login/otp-input';
import { PhoneCountrySelect } from '@/components/registration/phone-country-select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Mail, Phone, AlertCircle, Loader2, MessageSquare, PhoneCall } from 'lucide-react';
import { sendLoginCode, verifyLoginCode } from '@/apis/auth';
import { markLoggedIn } from '@/lib/auth-flow';
import { persistUserPublic, persistAccessToken, setRegistrationMeta } from '@/lib/current-session';
import {
  composeE164,
  defaultCountryForLanguage,
  parseE164Digits,
  type PhoneCountry,
} from '@/lib/phone-e164';

function isValidE164Digits(digits: string): boolean {
  return digits.length >= 9 && digits.length <= 18;
}

type Step = 'input' | 'verification';
type InputMode = 'email' | 'phone';
type PhoneOtpDelivery = 'sms' | 'voice';

const EMAIL_STORAGE_KEY = 'mentalica_email';
const PHONE_STORAGE_KEY = 'mentalica_phone';
const MAX_ATTEMPTS = 5;

/** Survives React Strict Mode remount so we do not POST verify twice for the same OTP. */
let otpVerifyInflight: string | null = null;

export function EntryPage() {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>('en');
  const [step, setStep] = useState<Step>('input');
  const [inputMode, setInputMode] = useState<InputMode>('email');
  const [email, setEmail] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<PhoneCountry | null>(() =>
    defaultCountryForLanguage('en')
  );
  const [phoneNational, setPhoneNational] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [attempts, setAttempts] = useState(MAX_ATTEMPTS);
  const [isLoading, setIsLoading] = useState(false);
  const [sendError, setSendError] = useState('');
  const [codeExpiry, setCodeExpiry] = useState<Date | null>(null);
  const [timeLeft, setTimeLeft] = useState<string>('');
  const [expiresSeconds, setExpiresSeconds] = useState(600);
  const [phoneOtpDelivery, setPhoneOtpDelivery] = useState<PhoneOtpDelivery>('sms');
  const [phoneDeliveryUsed, setPhoneDeliveryUsed] = useState<PhoneOtpDelivery | null>(null);

  const t = translations[language];
  const regT = regTranslations[language];
  const isRtl = rtlLanguages.includes(language);

  const phoneE164 = useMemo(() => {
    if (!selectedCountry) return '';
    return composeE164(selectedCountry.dial, phoneNational);
  }, [selectedCountry, phoneNational]);

  useEffect(() => {
    setSelectedCountry(defaultCountryForLanguage(language));
  }, [language]);

  useEffect(() => {
    const savedEmail = localStorage.getItem(EMAIL_STORAGE_KEY);
    const savedPhone = localStorage.getItem(PHONE_STORAGE_KEY);
    if (savedEmail) setEmail(savedEmail);
    if (savedPhone) {
      const digits = savedPhone.replace(/\D/g, '');
      const parsed = parseE164Digits(digits);
      if (parsed) {
        setSelectedCountry(parsed.country);
        setPhoneNational(parsed.national);
      } else if (digits) {
        setPhoneNational(digits.replace(/^0+/, ''));
      }
    }
  }, []);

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

  const validateEmail = (v: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const handleSendCode = async () => {
    setSendError('');
    if (inputMode === 'email') {
      if (!validateEmail(email)) {
        setEmailError(t.invalidEmail);
        return;
      }
      setEmailError('');
      localStorage.setItem(EMAIL_STORAGE_KEY, email);
    } else {
      if (!selectedCountry) {
        setPhoneError(t.invalidPhone);
        return;
      }
      const digits = phoneE164.replace(/\D/g, '');
      if (!phoneE164 || !isValidE164Digits(digits)) {
        setPhoneError(t.invalidPhone);
        return;
      }
      setPhoneError('');
      localStorage.setItem(PHONE_STORAGE_KEY, phoneE164);
    }

    setIsLoading(true);
    const res = await sendLoginCode(
      inputMode === 'email'
        ? { channel: 'email', email: email.trim().toLowerCase() }
        : { channel: 'phone', phone: phoneE164, phoneOtpDelivery }
    );
    setIsLoading(false);

    if (!res.success || !res.data) {
      setSendError(res.error ?? t.sending);
      return;
    }

    if (inputMode === 'phone') {
      setPhoneDeliveryUsed(phoneOtpDelivery);
    } else {
      setPhoneDeliveryUsed(null);
    }

    const sec = res.data.expiresInSeconds ?? 600;
    setExpiresSeconds(sec);
    const expiry = new Date();
    expiry.setSeconds(expiry.getSeconds() + sec);
    setCodeExpiry(expiry);

    setStep('verification');
    setAttempts(MAX_ATTEMPTS);
    setOtp('');
    setOtpError('');
  };

  const handleVerifyCode = useCallback(async () => {
    if (otp.length !== 6) return;

    const inflightId = `${inputMode}:${
      inputMode === 'email' ? email.trim().toLowerCase() : phoneE164
    }:${otp}`;
    if (otpVerifyInflight === inflightId) return;
    otpVerifyInflight = inflightId;

    setIsLoading(true);
    setOtpError('');

    let res: Awaited<ReturnType<typeof verifyLoginCode>>;
    try {
      res = await verifyLoginCode(
        inputMode === 'email'
          ? { channel: 'email', email: email.trim().toLowerCase(), code: otp }
          : { channel: 'phone', phone: phoneE164, code: otp }
      );
    } finally {
      setIsLoading(false);
      if (otpVerifyInflight === inflightId) otpVerifyInflight = null;
    }

    if (!res.success || !res.data) {
      const newAttempts = attempts - 1;
      setAttempts(newAttempts);
      if (newAttempts <= 0) {
        setOtpError(t.tooManyAttempts);
      } else {
        setOtpError(`${res.error ?? t.wrongCode} (${newAttempts} ${t.attemptsLeft})`);
      }
      setOtp('');
      return;
    }

    const data = res.data;

    if (data.status === 'authenticated') {
      persistAccessToken(data.tokens.accessToken);
      persistUserPublic(data.user);
      markLoggedIn();
      router.replace('/home');
      return;
    }

    if (data.status === 'needs_registration') {
      setRegistrationMeta({
        registrationToken: data.registrationToken,
        channel: data.channel,
        email: data.email,
        phone: data.phone,
      });
      router.replace('/registration');
      return;
    }
  }, [otp, attempts, t, inputMode, email, phoneE164, router]);

  useEffect(() => {
    if (otp.length === 6 && step === 'verification' && attempts > 0) {
      void handleVerifyCode();
    }
  }, [otp, step, attempts, handleVerifyCode]);

  const handleResendCode = async () => {
    setOtpError('');
    setOtp('');
    await handleSendCode();
  };

  const maskEmail = (em: string): string => {
    const [local, domain] = em.split('@');
    if (!local || !domain) return em;
    if (local.length <= 3) return em;
    return `${local.slice(0, 3)}${'*'.repeat(Math.min(local.length - 3, 5))}@${domain}`;
  };

  const maskPhone = (p: string): string => {
    const digits = p.replace(/\D/g, '');
    if (digits.length <= 4) return p;
    return `${'*'.repeat(digits.length - 4)}${digits.slice(-4)}`;
  };

  const getMaskedContact = (): string =>
    inputMode === 'email' ? maskEmail(email) : maskPhone(phoneE164);

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="absolute inset-0 bg-[#8E39A9]" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#7B2D9466] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#40E0D04D] rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#6B25904D] rounded-full blur-2xl" />

      <header className="relative w-full p-4 flex justify-end">
        <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
      </header>

      <main className="relative flex-1 flex items-center justify-center px-4 pb-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 text-balance">
              {t.welcome}
            </h1>
            <p className="text-white/90 text-lg font-medium">{t.subtitle}</p>
          </div>

          <div className="bg-card/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-border/50 shadow-xl shadow-primary/5">
            {step === 'input' && (
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-black font-medium">{t.enterEmailOrPhone}</p>
                </div>

                <div className="flex rounded-xl bg-muted p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setInputMode('email');
                      setPhoneDeliveryUsed(null);
                    }}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all',
                      inputMode === 'email'
                        ? 'bg-white text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <Mail className="h-4 w-4" />
                    {t.enterEmail}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInputMode('phone');
                      setPhoneOtpDelivery('sms');
                    }}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all',
                      inputMode === 'phone'
                        ? 'bg-white text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <Phone className="h-4 w-4" />
                    {t.enterPhone}
                  </button>
                </div>

                <div className="space-y-4">
                  {inputMode === 'email' && (
                    <>
                      <div className="relative">
                        <Mail
                          className={cn(
                            'absolute top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground',
                            isRtl ? 'right-3' : 'left-3'
                          )}
                        />
                        <Input
                          type="email"
                          placeholder={t.emailPlaceholder}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setEmailError('');
                            setSendError('');
                          }}
                          className={cn(
                            'h-12 bg-input border-border text-foreground placeholder:text-muted-foreground',
                            isRtl ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4',
                            emailError && 'border-destructive'
                          )}
                          disabled={isLoading}
                          onKeyDown={(e) => e.key === 'Enter' && void handleSendCode()}
                        />
                      </div>
                      {emailError && (
                        <div className="flex items-center gap-2 text-destructive text-sm">
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          <span>{emailError}</span>
                        </div>
                      )}
                    </>
                  )}

                  {inputMode === 'phone' && (
                    <>
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1.5">
                            {regT.registration.phoneCountry}
                          </p>
                          <PhoneCountrySelect
                            value={selectedCountry}
                            onChange={(c) => {
                              setSelectedCountry(c);
                              setPhoneError('');
                              setSendError('');
                            }}
                            placeholder={regT.registration.phoneCountry}
                            searchPlaceholder={regT.registration.searchCountry}
                            emptyText={regT.registration.noCountry}
                          />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1.5">
                            {regT.registration.nationalNumber}
                          </p>
                          <div className="relative">
                            <Phone
                              className={cn(
                                'absolute top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground z-10 pointer-events-none',
                                isRtl ? 'right-3' : 'left-3'
                              )}
                            />
                            <Input
                              type="tel"
                              inputMode="numeric"
                              placeholder="501234567"
                              value={phoneNational}
                              onChange={(e) => {
                                setPhoneNational(e.target.value.replace(/[^\d\s-]/g, ''));
                                setPhoneError('');
                                setSendError('');
                              }}
                              className={cn(
                                'h-12 bg-input border-border text-foreground placeholder:text-muted-foreground',
                                isRtl ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4',
                                phoneError && 'border-destructive'
                              )}
                              disabled={isLoading}
                              autoComplete="tel-national"
                              onKeyDown={(e) => e.key === 'Enter' && void handleSendCode()}
                            />
                          </div>
                        </div>
                      </div>
                      {phoneError && (
                        <div className="flex items-center gap-2 text-destructive text-sm">
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          <span>{phoneError}</span>
                        </div>
                      )}

                      <div className="space-y-2 pt-1">
                        <p className="text-sm font-medium text-foreground">{t.phoneOtpHowToReceive}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setPhoneOtpDelivery('sms')}
                            className={cn(
                              'flex items-center justify-center gap-2 rounded-xl border py-3 px-3 text-sm font-medium transition-all',
                              phoneOtpDelivery === 'sms'
                                ? 'border-[#1A7E96] bg-[#1A7E96]/10 text-foreground shadow-sm'
                                : 'border-border bg-card text-muted-foreground hover:text-foreground'
                            )}
                          >
                            <MessageSquare className="h-4 w-4 shrink-0" />
                            {t.phoneOtpSms}
                          </button>
                          <button
                            type="button"
                            onClick={() => setPhoneOtpDelivery('voice')}
                            className={cn(
                              'flex items-center justify-center gap-2 rounded-xl border py-3 px-3 text-sm font-medium transition-all',
                              phoneOtpDelivery === 'voice'
                                ? 'border-[#1A7E96] bg-[#1A7E96]/10 text-foreground shadow-sm'
                                : 'border-border bg-card text-muted-foreground hover:text-foreground'
                            )}
                          >
                            <PhoneCall className="h-4 w-4 shrink-0" />
                            {t.phoneOtpVoice}
                          </button>
                        </div>
                      </div>
                    </>
                  )}

                  {sendError && (
                    <div className="flex items-center gap-2 text-destructive text-sm">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{sendError}</span>
                    </div>
                  )}

                  <Button
                    type="button"
                    onClick={() => void handleSendCode()}
                    disabled={
                      isLoading ||
                      (inputMode === 'email'
                        ? !email
                        : !selectedCountry ||
                          !isValidE164Digits(phoneE164.replace(/\D/g, '')))
                    }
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

            {step === 'verification' && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-muted-foreground">{t.codeSentTo}</p>
                  <p className="text-foreground font-medium">{getMaskedContact()}</p>
                  <p className="text-sm text-muted-foreground">
                    {t.codeExpires}
                    {timeLeft && (
                      <span className="ms-2 text-primary font-mono">({timeLeft})</span>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {inputMode === 'email'
                      ? `Code valid ~${Math.floor(expiresSeconds / 60)} min — check your email.`
                      : phoneDeliveryUsed === 'voice'
                        ? `${t.codeCheckVoice} (~${Math.floor(expiresSeconds / 60)} min).`
                        : `${t.codeCheckSms} (~${Math.floor(expiresSeconds / 60)} min).`}{' '}
                    Dev: server logs if email/SMS/voice not configured.
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-center text-foreground font-medium">{t.enterCode}</p>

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
                    type="button"
                    onClick={() => void handleResendCode()}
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
