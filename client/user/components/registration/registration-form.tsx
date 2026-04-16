"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";
import { languages, type Language } from "@/lib/registration/translations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";
import { markLoggedIn, markRegistered } from "@/lib/auth-flow";
import { register, toApiLocale } from "@/apis";
import type { Gender } from "@/lib/chatbot/types";
import { User, Calendar, Globe, Mail, Phone, Loader2, Lock } from "lucide-react";
import Link from "next/link";

export function RegistrationForm({ initialEmail = "" }: { initialEmail?: string }) {
  const router = useRouter();
  const { t, dir } = useLanguage();
  const [agreedToDisclaimer, setAgreedToDisclaimer] = useState(false);
  const [accountLanguage, setAccountLanguage] = useState<Language>("en");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [email, setEmail] = useState(initialEmail);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [nickname, setNickname] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const pwdLabel = t.registration.password;
  const confirmPwdLabel = t.registration.confirmPassword;
  const pwdMismatch = t.validation.passwordMismatch;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    if (password !== confirmPassword) {
      setSubmitError(pwdMismatch);
      return;
    }

    if (!gender) {
      setSubmitError(t.validation.required);
      return;
    }

    setIsSubmitting(true);
    const apiGender: Gender =
      gender === "prefer-not-to-say" ? "other" : (gender as Gender);

    const result = await register({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      nickname: nickname.trim(),
      email: email.trim().toLowerCase(),
      phoneNumber: phoneNumber.trim(),
      language: accountLanguage,
      password,
      dateOfBirth,
      gender: apiGender,
      locale: toApiLocale(accountLanguage),
    });

    setIsSubmitting(false);

    if (!result.success) {
      setSubmitError(result.error ?? "Registration failed");
      return;
    }

    markRegistered();
    markLoggedIn();
    router.replace("/chatbot");
  };

  if (!t) return null;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" dir={dir}>
      {submitError ? (
        <div
          className="rounded-lg border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive"
          role="alert"
        >
          {submitError}
        </div>
      ) : null}

      {/* Email and Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel>
              {t.registration.email} <span className="text-destructive">*</span>
            </FieldLabel>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-3" />
              <Input
                type="email"
                placeholder={t.registration.email}
                className="pl-10 rtl:pl-4 rtl:pr-10 bg-card"
                required
                value={email}
                onChange={(ev) => setEmail(ev.target.value)}
                autoComplete="email"
              />
            </div>
          </Field>
        </FieldGroup>
        <FieldGroup>
          <Field>
            <FieldLabel>
              {t.registration.phone} <span className="text-destructive">*</span>
            </FieldLabel>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-3" />
              <Input
                type="tel"
                placeholder={t.registration.phone}
                className="pl-10 rtl:pl-4 rtl:pr-10 bg-card"
                required
                value={phoneNumber}
                onChange={(ev) => setPhoneNumber(ev.target.value)}
                autoComplete="tel"
              />
            </div>
          </Field>
        </FieldGroup>
      </div>

      {/* Password */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel>
              {pwdLabel} <span className="text-destructive">*</span>
            </FieldLabel>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-3" />
              <Input
                type="password"
                className="pl-10 rtl:pl-4 rtl:pr-10 bg-card"
                required
                minLength={8}
                value={password}
                onChange={(ev) => setPassword(ev.target.value)}
                autoComplete="new-password"
              />
            </div>
          </Field>
        </FieldGroup>
        <FieldGroup>
          <Field>
            <FieldLabel>
              {confirmPwdLabel} <span className="text-destructive">*</span>
            </FieldLabel>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-3" />
              <Input
                type="password"
                className="pl-10 rtl:pl-4 rtl:pr-10 bg-card"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(ev) => setConfirmPassword(ev.target.value)}
                autoComplete="new-password"
              />
            </div>
          </Field>
        </FieldGroup>
      </div>

      {/* Name Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel>
              {t.registration.firstName} <span className="text-destructive">*</span>
            </FieldLabel>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-3" />
              <Input
                type="text"
                placeholder={t.registration.firstName}
                className="pl-10 rtl:pl-4 rtl:pr-10 bg-card"
                required
                value={firstName}
                onChange={(ev) => setFirstName(ev.target.value)}
                autoComplete="given-name"
              />
            </div>
          </Field>
        </FieldGroup>
        <FieldGroup>
          <Field>
            <FieldLabel>
              {t.registration.lastName} <span className="text-destructive">*</span>
            </FieldLabel>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-3" />
              <Input
                type="text"
                placeholder={t.registration.lastName}
                className="pl-10 rtl:pl-4 rtl:pr-10 bg-card"
                required
                value={lastName}
                onChange={(ev) => setLastName(ev.target.value)}
                autoComplete="family-name"
              />
            </div>
          </Field>
        </FieldGroup>
      </div>

      {/* Nickname and Language */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel>
              {t.registration.nickname} <span className="text-destructive">*</span>
            </FieldLabel>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-3" />
              <Input
                type="text"
                placeholder={t.registration.nickname}
                className="pl-10 rtl:pl-4 rtl:pr-10 bg-card"
                required
                value={nickname}
                onChange={(ev) => setNickname(ev.target.value)}
                autoComplete="nickname"
              />
            </div>
          </Field>
        </FieldGroup>
        <FieldGroup>
          <Field>
            <FieldLabel>
              {t.selectLanguage} <span className="text-destructive">*</span>
            </FieldLabel>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-3 z-10 pointer-events-none" />
              <Select value={accountLanguage} onValueChange={(value) => setAccountLanguage(value as Language)}>
                <SelectTrigger className="pl-10 rtl:pl-4 rtl:pr-10 bg-card">
                  <SelectValue placeholder={t.selectLanguage} />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      <span className="flex items-center gap-2">
                        <span>{lang.nativeName}</span>
                        <span className="text-muted-foreground text-xs">({lang.name})</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </Field>
        </FieldGroup>
      </div>

      {/* Date of Birth and Gender */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel>
              {t.registration.dateOfBirth} <span className="text-destructive">*</span>
            </FieldLabel>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-3 pointer-events-none" />
              <Input
                type="date"
                className="pl-10 rtl:pl-4 rtl:pr-10 bg-card"
                required
                value={dateOfBirth}
                onChange={(ev) => setDateOfBirth(ev.target.value)}
              />
            </div>
          </Field>
        </FieldGroup>
        <FieldGroup>
          <Field>
            <FieldLabel>
              {t.registration.gender} <span className="text-destructive">*</span>
            </FieldLabel>
            <Select value={gender || undefined} onValueChange={setGender} required>
              <SelectTrigger className="bg-card">
                <SelectValue placeholder={t.registration.gender} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">{t.registration.genderOptions.male}</SelectItem>
                <SelectItem value="female">{t.registration.genderOptions.female}</SelectItem>
                <SelectItem value="other">{t.registration.genderOptions.other}</SelectItem>
                <SelectItem value="prefer-not-to-say">{t.registration.genderOptions.preferNotToSay}</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </FieldGroup>
      </div>

      <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50 border border-border">
        <Checkbox
          id="disclaimer"
          checked={agreedToDisclaimer}
          onCheckedChange={(checked) => setAgreedToDisclaimer(checked as boolean)}
          className="h-5 w-5 border-2"
        />
        <label htmlFor="disclaimer" className="text-sm text-foreground leading-relaxed cursor-pointer">
          {t.registration.disclaimerText}{" "}
          <a href="/admin/disclaimer" className="text-[#8E39A9] hover:underline font-medium">
            {t.registration.disclaimerLink}
          </a>
        </label>
      </div>

      <Button
        type="submit"
        className="w-full h-12 text-base font-semibold text-white"
        style={{ backgroundColor: "#8E39A9" }}
        disabled={!agreedToDisclaimer || isSubmitting}
      >
        {isSubmitting ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin shrink-0" />
            {t.registration.submit}
          </span>
        ) : (
          t.registration.submit
        )}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {t.registration.alreadyHaveAccount}{" "}
        <Link href="/login" className="text-[#8E39A9] font-medium hover:underline">
          {t.registration.signIn}
        </Link>
      </p>
    </form>
  );
}
