"use client";

import { useState, useRef, useCallback, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocale } from "@/components/locale-provider";
import { submitTherapistRegistration } from "@/lib/api";
import { localeNames, type Locale } from "@/lib/translations";
import { ChevronDown, Upload, X, Camera, AlertCircle, CheckCircle2 } from "lucide-react";

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("read failed"));
    reader.readAsDataURL(file);
  });
}

function apiErrors(locale: Locale) {
  const he = locale === "he";
  return {
    network: he ? "לא ניתן לשמור כעת. נסי שוב." : "Could not save. Please try again.",
    conflict: he ? "כתובת הדוא״ל כבר רשומה במערכת." : "This email is already registered.",
    generic: he ? "שגיאה בשמירה." : "Save failed.",
  };
}

const countryCodes = [
  { code: "+1", country: "US/CA" },
  { code: "+44", country: "UK" },
  { code: "+972", country: "IL" },
  { code: "+49", country: "DE" },
  { code: "+34", country: "ES" },
  { code: "+39", country: "IT" },
  { code: "+33", country: "FR" },
  { code: "+7", country: "RU" },
  { code: "+48", country: "PL" },
  { code: "+30", country: "GR" },
  { code: "+31", country: "NL" },
  { code: "+420", country: "CZ" },
  { code: "+40", country: "RO" },
  { code: "+36", country: "HU" },
  { code: "+46", country: "SE" },
  { code: "+966", country: "SA" },
  { code: "+971", country: "AE" },
  { code: "+20", country: "EG" },
  { code: "+81", country: "JP" },
  { code: "+86", country: "CN" },
  { code: "+91", country: "IN" },
  { code: "+55", country: "BR" },
  { code: "+52", country: "MX" },
  { code: "+61", country: "AU" },
];

const countries = [
  "United States", "Canada", "United Kingdom", "Israel", "Germany", "Spain",
  "Italy", "France", "Russia", "Poland", "Greece", "Netherlands", "Czech Republic",
  "Romania", "Hungary", "Sweden", "Saudi Arabia", "United Arab Emirates", "Egypt",
  "Japan", "China", "India", "Brazil", "Mexico", "Australia", "Argentina",
  "South Africa", "Turkey", "South Korea", "Switzerland", "Austria", "Belgium",
  "Portugal", "Norway", "Denmark", "Finland", "Ireland", "New Zealand",
];

const currencies = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "ILS", symbol: "₪", name: "Israeli Shekel" },
  { code: "CHF", symbol: "Fr", name: "Swiss Franc" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "CNY", symbol: "¥", name: "Chinese Yuan" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "BRL", symbol: "R$", name: "Brazilian Real" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  { code: "RUB", symbol: "₽", name: "Russian Ruble" },
  { code: "PLN", symbol: "zł", name: "Polish Zloty" },
  { code: "SEK", symbol: "kr", name: "Swedish Krona" },
  { code: "SAR", symbol: "﷼", name: "Saudi Riyal" },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
];

function PopupOverlay({
  type,
  message,
  okLabel,
  onClose,
}: {
  type: "error" | "success";
  message: string;
  okLabel: string;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  useLayoutEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div
        className="w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-2xl flex flex-col items-center gap-4 animate-in fade-in zoom-in-95 duration-200"
        role="alertdialog"
        aria-modal="true"
      >
        {type === "error" ? (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
            <AlertCircle className="h-6 w-6 text-destructive" />
          </div>
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10">
            <CheckCircle2 className="h-6 w-6 text-emerald-500" />
          </div>
        )}
        <p className="text-center text-sm font-medium text-foreground leading-relaxed">
          {message}
        </p>
        <Button
          onClick={onClose}
          className={`min-w-24 ${type === "success" ? "bg-emerald-600 hover:bg-emerald-700 text-white" : ""}`}
          variant={type === "error" ? "destructive" : "default"}
        >
          {okLabel}
        </Button>
      </div>
    </div>,
    document.body
  );
}

function MultiSelect({
  options,
  selected,
  onChange,
  placeholder,
  max,
  hasError,
}: {
  options: { value: string; label: string }[];
  selected: string[];
  onChange: (val: string[]) => void;
  placeholder: string;
  max?: number;
  hasError?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocPointerDown = (e: PointerEvent) => {
      const root = rootRef.current;
      if (root && !root.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDocPointerDown, true);
    return () => document.removeEventListener("pointerdown", onDocPointerDown, true);
  }, [open]);

  const toggle = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter((s) => s !== value));
    } else if (!max || selected.length < max) {
      onChange([...selected, value]);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 min-h-10 bg-background ${
          hasError
            ? "border-destructive ring-1 ring-destructive/30"
            : "border-input"
        }`}
      >
        <span className={selected.length === 0 ? "text-muted-foreground" : "text-foreground"}>
          {selected.length === 0
            ? placeholder
            : selected
                .map((s) => options.find((o) => o.value === s)?.label)
                .join(", ")}
        </span>
        <ChevronDown className="h-4 w-4 opacity-50 shrink-0" />
      </button>
      {open && (
        <div className="absolute z-50 mt-1 w-full rounded-md border border-border bg-popover p-1 shadow-md max-h-60 overflow-y-auto">
          {options.map((option) => {
            const isSelected = selected.includes(option.value);
            const isDisabled = !isSelected && !!max && selected.length >= max;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  if (!isDisabled) toggle(option.value);
                }}
                className={`flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm transition-colors ${
                  isDisabled
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:bg-accent hover:text-accent-foreground cursor-pointer"
                } ${isSelected ? "bg-primary/10 text-primary font-medium" : "text-popover-foreground"}`}
              >
                <div
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input"
                  }`}
                >
                  {isSelected && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                {option.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FormField({
  label,
  children,
  className,
  error,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
  error?: string;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className ?? ""}`}>
      <Label className="text-sm font-medium text-foreground">{label}</Label>
      {children}
      {error && error.trim() !== "" && (
        <span className="text-xs text-destructive font-medium">{error}</span>
      )}
    </div>
  );
}

export function RegistrationProfileContent() {
  const { t, locale } = useLocale();
  const sendLabel = t.send;
  const successLabel = t.regUpdateSuccess;
  const [personalOpen, setPersonalOpen] = useState(true);
  const [professionalOpen, setProfessionalOpen] = useState(false);
  const [popup, setPopup] = useState<{ type: "error" | "success"; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [countryCode, setCountryCode] = useState("+1");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [education, setEducation] = useState("");
  const [academicDegree, setAcademicDegree] = useState("");
  const [yearsExperience, setYearsExperience] = useState("");
  const [certificationNo, setCertificationNo] = useState("");
  const [specializations, setSpecializations] = useState<string[]>([]);
  const [methodologies, setMethodologies] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [currency, setCurrency] = useState("");
  const [fullSessionPrice, setFullSessionPrice] = useState("");
  const [shortSessionPrice, setShortSessionPrice] = useState("");
  const [videoChat, setVideoChat] = useState(false);
  const [chatRoutersBuilder, setChatRoutersBuilder] = useState(false);
  const [groupFacilitator, setGroupFacilitator] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [personalErrors, setPersonalErrors] = useState<Record<string, string>>({});
  const [professionalErrors, setProfessionalErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const photoFileRef = useRef<File | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      photoFileRef.current = file;
      const url = URL.createObjectURL(file);
      setProfilePhoto(url);
    }
  };

  const removePhoto = () => {
    setProfilePhoto((prev) => {
      if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev);
      return null;
    });
    photoFileRef.current = null;
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handlePhoneChange = (val: string) => {
    const digitsOnly = val.replace(/\D/g, "");
    setPhone(digitsOnly);
    if (digitsOnly.length > 0) {
      setPersonalErrors((prev) => {
        const next = { ...prev };
        delete next.phone;
        return next;
      });
    }
  };

  const clearPersonalError = (field: string) => {
    setPersonalErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const clearProfessionalError = (field: string) => {
    setProfessionalErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validatePersonal = useCallback((): boolean => {
    const errors: Record<string, string> = {};
    if (!firstName.trim()) errors.firstName = " ";
    if (!lastName.trim()) errors.lastName = " ";
    if (!phone.trim()) {
      errors.phone = " ";
    } else if (!/^\d+$/.test(phone)) {
      errors.phone = t.regPhoneError;
    }
    if (!country) errors.country = " ";
    if (!email.trim()) errors.email = " ";
    if (!password.trim()) errors.password = " ";
    setPersonalErrors(errors);
    return Object.keys(errors).length === 0;
  }, [firstName, lastName, phone, country, email, password, t]);

  const validateProfessional = useCallback((): boolean => {
    const errors: Record<string, string> = {};
    if (!education.trim()) errors.education = " ";
    if (!academicDegree) errors.academicDegree = " ";
    if (!yearsExperience) errors.yearsExperience = " ";
    if (specializations.length === 0) errors.specializations = " ";
    if (methodologies.length === 0) errors.methodologies = " ";
    if (languages.length === 0) errors.languages = " ";
    setProfessionalErrors(errors);
    return Object.keys(errors).length === 0;
  }, [education, academicDegree, yearsExperience, specializations, methodologies, languages]);

  const handlePersonalSend = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = validatePersonal();
    if (!valid) {
      setPopup({ type: "error", message: t.regFixFields });
      return;
    }
    setPersonalOpen(false);
    setProfessionalOpen(true);
  };

  const handleProfessionalSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateProfessional()) {
      setPopup({ type: "error", message: t.regFixFields });
      return;
    }
    if (!validatePersonal()) {
      setPopup({ type: "error", message: t.regFixFields });
      return;
    }

    const err = apiErrors(locale);
    setSubmitting(true);
    try {
      let profilePhotoBase64: string | null = null;
      if (photoFileRef.current) {
        profilePhotoBase64 = await fileToBase64(photoFileRef.current);
      }

      const body = {
        firstName,
        lastName,
        countryCode,
        phone,
        organization: organization.trim() || null,
        country,
        city: city.trim() || null,
        email,
        password,
        education,
        academicDegree,
        yearsExperience,
        certificationNo: certificationNo.trim() || null,
        specializations,
        methodologies,
        languages,
        currency: currency || null,
        fullSessionPrice: fullSessionPrice === "" ? null : fullSessionPrice,
        shortSessionPrice: shortSessionPrice === "" ? null : shortSessionPrice,
        videoChat,
        chatRoutersBuilder,
        groupFacilitator,
        profilePhotoBase64,
      };

      const res = await submitTherapistRegistration(body);
      if (res.status === 409) {
        setPopup({ type: "error", message: err.conflict });
        return;
      }
      if (!res.ok) {
        setPopup({ type: "error", message: err.generic });
        return;
      }
      setPopup({ type: "success", message: successLabel });
    } catch {
      setPopup({ type: "error", message: err.network });
    } finally {
      setSubmitting(false);
    }
  };

  const degreeOptions = [
    { value: "ba", label: t.regDegreeBa },
    { value: "ma", label: t.regDegreeMa },
    { value: "phd", label: t.regDegreePhd },
    { value: "md", label: t.regDegreeMd },
  ];
  const yearsOptions = [
    { value: "0-2", label: "0-2" },
    { value: "3-5", label: "3-5" },
    { value: "6-10", label: "6-10" },
    { value: "11-15", label: "11-15" },
    { value: "16-20", label: "16-20" },
    { value: "20+", label: "20+" },
  ];
  const specOptions = [
    { value: "cbt", label: t.regSpecCbt },
    { value: "psychodynamic", label: t.regSpecPsychodynamic },
    { value: "family", label: t.regSpecFamily },
    { value: "group", label: t.regSpecGroup },
    { value: "trauma", label: t.regSpecTrauma },
    { value: "child", label: t.regSpecChild },
  ];
  const methodOptions = [
    { value: "cbt", label: t.regMethodCbt },
    { value: "dbt", label: t.regMethodDbt },
    { value: "emdr", label: t.regMethodEmdr },
    { value: "mindfulness", label: t.regMethodMindfulness },
    { value: "art", label: t.regMethodArt },
    { value: "narrative", label: t.regMethodNarrative },
  ];
  const langOptions = Object.entries(localeNames).map(([code, name]) => ({
    value: code,
    label: name,
  }));
  const inputErrorClass = "border-destructive ring-1 ring-destructive/30 focus-visible:ring-destructive";

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-4">
      {popup && (
        <PopupOverlay
          type={popup.type}
          message={popup.message}
          okLabel={t.regOk}
          onClose={() => setPopup(null)}
        />
      )}
      <section className="rounded-xl border border-border bg-card overflow-hidden">
        <button
          type="button"
          onClick={() => setPersonalOpen(!personalOpen)}
          className="flex w-full items-center justify-between px-5 py-4 hover:bg-secondary/50 transition-colors"
        >
          <h3 className="text-lg font-semibold text-foreground">
            {t.regPersonalDetails}
          </h3>
          <ChevronDown
            className={`h-5 w-5 text-muted-foreground transition-transform duration-200 ${
              personalOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        {personalOpen && (
          <form onSubmit={handlePersonalSend} className="px-5 pb-5" noValidate>
            <div className="border-t border-border pt-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label={t.regFirstName} error={personalErrors.firstName}>
                  <Input
                    placeholder={t.regFirstNamePh}
                    value={firstName}
                    onChange={(e) => { setFirstName(e.target.value); clearPersonalError("firstName"); }}
                    className={`bg-background ${personalErrors.firstName ? inputErrorClass : ""}`}
                  />
                </FormField>
                <FormField label={t.regLastName} error={personalErrors.lastName}>
                  <Input
                    placeholder={t.regLastNamePh}
                    value={lastName}
                    onChange={(e) => { setLastName(e.target.value); clearPersonalError("lastName"); }}
                    className={`bg-background ${personalErrors.lastName ? inputErrorClass : ""}`}
                  />
                </FormField>
                <FormField label={t.regPhone} error={personalErrors.phone}>
                  <div className="flex gap-2">
                    <Select value={countryCode} onValueChange={setCountryCode}>
                      <SelectTrigger className="bg-background w-28 shrink-0">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="max-h-60">
                        {countryCodes.map((cc) => (
                          <SelectItem key={cc.code} value={cc.code}>
                            {cc.code} {cc.country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      type="tel"
                      placeholder={t.regPhonePh}
                      value={phone}
                      onChange={(e) => { handlePhoneChange(e.target.value); }}
                      className={`bg-background flex-1 ${personalErrors.phone ? inputErrorClass : ""}`}
                    />
                  </div>
                </FormField>
                <FormField label={t.regOrganization}>
                  <Input
                    placeholder={t.regOrganization}
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="bg-background"
                  />
                </FormField>
                <FormField label={t.regCountry} error={personalErrors.country}>
                  <Select value={country} onValueChange={(val) => { setCountry(val); clearPersonalError("country"); }}>
                    <SelectTrigger className={`bg-background ${personalErrors.country ? "border-destructive ring-1 ring-destructive/30" : ""}`}>
                      <SelectValue placeholder={t.regCountry} />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {countries.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
                <FormField label={t.regCity}>
                  <Input
                    placeholder={t.regCityPh}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="bg-background"
                  />
                </FormField>
                <FormField label={t.regEmail} error={personalErrors.email}>
                  <Input
                    type="email"
                    placeholder={t.regEmailPh}
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); clearPersonalError("email"); }}
                    className={`bg-background ${personalErrors.email ? inputErrorClass : ""}`}
                  />
                </FormField>
                <FormField label={t.regPassword} error={personalErrors.password}>
                  <Input
                    type="password"
                    placeholder={t.regPasswordPh}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); clearPersonalError("password"); }}
                    className={`bg-background ${personalErrors.password ? inputErrorClass : ""}`}
                  />
                </FormField>
              </div>
              <div className="flex justify-end mt-5">
                <Button type="submit" size="lg" className="min-w-32 text-base font-semibold">
                  {sendLabel}
                </Button>
              </div>
            </div>
          </form>
        )}
      </section>

      <section className="rounded-xl border border-border bg-card overflow-hidden">
        <button
          type="button"
          onClick={() => setProfessionalOpen(!professionalOpen)}
          className="flex w-full items-center justify-between px-5 py-4 hover:bg-secondary/50 transition-colors"
        >
          <h3 className="text-lg font-semibold text-foreground">
            {t.regProfessionalInfo}
          </h3>
          <ChevronDown
            className={`h-5 w-5 text-muted-foreground transition-transform duration-200 ${
              professionalOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {professionalOpen && (
          <form onSubmit={handleProfessionalSend} className="px-5 pb-5" noValidate>
            <div className="border-t border-border pt-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label={t.regEducation} error={professionalErrors.education}>
                  <Input
                    placeholder={t.regEducationPh}
                    value={education}
                    onChange={(e) => { setEducation(e.target.value); clearProfessionalError("education"); }}
                    className={`bg-background ${professionalErrors.education ? inputErrorClass : ""}`}
                  />
                </FormField>
                <FormField label={t.regAcademicDegree} error={professionalErrors.academicDegree}>
                  <Select value={academicDegree} onValueChange={(val) => { setAcademicDegree(val); clearProfessionalError("academicDegree"); }}>
                    <SelectTrigger className={`bg-background ${professionalErrors.academicDegree ? "border-destructive ring-1 ring-destructive/30" : ""}`}>
                      <SelectValue placeholder={t.regSelectDegree} />
                    </SelectTrigger>
                    <SelectContent>
                      {degreeOptions.map((d) => (
                        <SelectItem key={d.value} value={d.value}>
                          {d.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
                <FormField label={t.regYearsExperience} error={professionalErrors.yearsExperience}>
                  <Select value={yearsExperience} onValueChange={(val) => { setYearsExperience(val); clearProfessionalError("yearsExperience"); }}>
                    <SelectTrigger className={`bg-background ${professionalErrors.yearsExperience ? "border-destructive ring-1 ring-destructive/30" : ""}`}>
                      <SelectValue placeholder={t.regSelectYears} />
                    </SelectTrigger>
                    <SelectContent>
                      {yearsOptions.map((y) => (
                        <SelectItem key={y.value} value={y.value}>
                          {y.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
                <FormField label={t.regCertificationNo}>
                  <Input
                    placeholder={t.regCertificationPh}
                    value={certificationNo}
                    onChange={(e) => setCertificationNo(e.target.value)}
                    className="bg-background"
                  />
                </FormField>
                <FormField label={t.regMainSpecialization} className="sm:col-span-2" error={professionalErrors.specializations}>
                  <MultiSelect
                    options={specOptions}
                    selected={specializations}
                    onChange={(val) => { setSpecializations(val); clearProfessionalError("specializations"); }}
                    placeholder={t.regSelectSpecializations}
                    hasError={!!professionalErrors.specializations}
                  />
                </FormField>
                <FormField label={t.regWorkingMethodologies} className="sm:col-span-2" error={professionalErrors.methodologies}>
                  <MultiSelect
                    options={methodOptions}
                    selected={methodologies}
                    onChange={(val) => { setMethodologies(val); clearProfessionalError("methodologies"); }}
                    placeholder={t.regSelectMethodologies}
                    hasError={!!professionalErrors.methodologies}
                  />
                </FormField>
                <FormField label={t.regLanguages} className="sm:col-span-2" error={professionalErrors.languages}>
                  <MultiSelect
                    options={langOptions}
                    selected={languages}
                    onChange={(val) => { setLanguages(val); clearProfessionalError("languages"); }}
                    placeholder={t.regSelectLanguages}
                    max={3}
                    hasError={!!professionalErrors.languages}
                  />
                </FormField>
              </div>

              <div className="mt-5 pt-4 border-t border-border">
                <h4 className="text-sm font-semibold text-foreground mb-3">
                  {t.regPricing}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField label={t.regCurrency}>
                    <Select value={currency} onValueChange={setCurrency}>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder={t.regSelectCurrency} />
                      </SelectTrigger>
                      <SelectContent className="max-h-60">
                        {currencies.map((c) => (
                          <SelectItem key={c.code} value={c.code}>
                            {c.symbol} {c.code} - {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                  <FormField label={t.regFullSession}>
                    <Input
                      type="number"
                      min="0"
                      placeholder={t.regFullSessionPh}
                      value={fullSessionPrice}
                      onChange={(e) => setFullSessionPrice(e.target.value)}
                      className="bg-background"
                    />
                  </FormField>
                  <FormField label={t.regShortSession}>
                    <Input
                      type="number"
                      min="0"
                      placeholder={t.regShortSessionPh}
                      value={shortSessionPrice}
                      onChange={(e) => setShortSessionPrice(e.target.value)}
                      className="bg-background"
                    />
                  </FormField>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-border">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between rounded-lg border border-input bg-background px-4 py-3">
                    <Label className="text-sm font-medium text-foreground cursor-pointer">
                      {t.regVideoChat}
                    </Label>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {videoChat ? t.regYes : t.regNo}
                      </span>
                      <Switch
                        checked={videoChat}
                        onCheckedChange={setVideoChat}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-input bg-background px-4 py-3">
                    <Label className="text-sm font-medium text-foreground cursor-pointer">
                      {t.regChatRoutersBuilder}
                    </Label>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {chatRoutersBuilder ? t.regYes : t.regNo}
                      </span>
                      <Switch
                        checked={chatRoutersBuilder}
                        onCheckedChange={setChatRoutersBuilder}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-input bg-background px-4 py-3">
                    <Label className="text-sm font-medium text-foreground cursor-pointer">
                      {t.regGroupFacilitator}
                    </Label>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {groupFacilitator ? t.regYes : t.regNo}
                      </span>
                      <Switch
                        checked={groupFacilitator}
                        onCheckedChange={setGroupFacilitator}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-border">
                <Label className="text-sm font-medium text-foreground mb-3 block">
                  {t.regProfilePhoto}
                </Label>
                <div className="flex items-center gap-4">
                  {profilePhoto ? (
                    <div className="relative">
                      <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-primary/20">
                        <img
                          src={profilePhoto}
                          alt="Profile"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={removePhoto}
                        className="absolute -top-1 -end-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
                        aria-label="Remove photo"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <div className="h-20 w-20 rounded-full border-2 border-dashed border-border flex items-center justify-center bg-muted/50">
                      <Camera className="h-6 w-6 text-muted-foreground" />
                    </div>
                  )}
                  <div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      className="gap-1.5"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      {profilePhoto ? t.regChangePhoto : t.regUploadPhoto}
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-5">
                <Button
                  type="submit"
                  size="lg"
                  className="min-w-32 text-base font-semibold"
                  disabled={submitting}
                >
                  {submitting ? "..." : sendLabel}
                </Button>
              </div>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
