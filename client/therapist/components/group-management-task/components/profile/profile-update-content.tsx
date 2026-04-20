"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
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
import { localeNames } from "@/lib/translations";
import { ChevronDown, Upload, X, Camera, AlertCircle, CheckCircle2, Pencil } from "lucide-react";

interface ProfileTranslations {
  regPersonalDetails: string;
  regProfessionalInfo: string;
  regFirstName: string;
  regFirstNamePh: string;
  regLastName: string;
  regLastNamePh: string;
  regPhone: string;
  regPhonePh: string;
  regPhoneError: string;
  regCountryCode: string;
  regSelectCountryCode: string;
  regCountry: string;
  regSelectCountry: string;
  regCity: string;
  regCityPh: string;
  regOrganization: string;
  regSelectOrganization: string;
  regEmail: string;
  regEmailPh: string;
  regPassword: string;
  regPasswordPh: string;
  regEducation: string;
  regEducationPh: string;
  regAcademicDegree: string;
  regSelectDegree: string;
  regDegreeBa: string;
  regDegreeMa: string;
  regDegreePhd: string;
  regDegreeMd: string;
  regYearsExperience: string;
  regSelectYears: string;
  regCertificationNo: string;
  regCertificationPh: string;
  regMainSpecialization: string;
  regSelectSpecializations: string;
  regSpecCbt: string;
  regSpecPsychodynamic: string;
  regSpecFamily: string;
  regSpecGroup: string;
  regSpecTrauma: string;
  regSpecChild: string;
  regWorkingMethodologies: string;
  regSelectMethodologies: string;
  regMethodCbt: string;
  regMethodDbt: string;
  regMethodEmdr: string;
  regMethodMindfulness: string;
  regMethodArt: string;
  regMethodNarrative: string;
  regLanguages: string;
  regSelectLanguages: string;
  regPricing: string;
  regCurrency: string;
  regSelectCurrency: string;
  regFullSession: string;
  regFullSessionPh: string;
  regShortSession: string;
  regShortSessionPh: string;
  regVideoChat: string;
  regGroupFacilitator: string;
  regChatRoutersBuilder: string;
  regYes: string;
  regNo: string;
  regProfilePhoto: string;
  regUploadPhoto: string;
  regChangePhoto: string;
  regUpdate: string;
  regFixFields: string;
  regUpdateSuccess: string;
  regOk: string;
}

// ── Popup Overlay ──────────────────────────────────────────────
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
  return (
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
    </div>
  );
}

// ── MultiSelect with error state ──────────────────────────────
function MultiSelect({
  options,
  selected,
  onChange,
  placeholder,
  max,
  hasError,
  disabled,
}: {
  options: { value: string; label: string }[];
  selected: string[];
  onChange: (val: string[]) => void;
  placeholder: string;
  max?: number;
  hasError?: boolean;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);

  const toggle = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter((s) => s !== value));
    } else if (!max || selected.length < max) {
      onChange([...selected, value]);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => !disabled && setOpen(!open)}
        className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 min-h-10 ${
          disabled ? "bg-secondary/50 cursor-default opacity-70" : "bg-background"
        } ${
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
      {open && !disabled && (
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
      {open && !disabled && (
        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
      )}
    </div>
  );
}

// ── Pencil Edit Button ───────────────────────────────────────
function EditPencil({
  isEditing,
  onClick,
}: {
  isEditing: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-center h-7 w-7 rounded-md transition-colors shrink-0 ${
        isEditing
          ? "bg-primary text-primary-foreground"
          : "bg-secondary/80 text-muted-foreground hover:bg-primary/10 hover:text-primary"
      }`}
      aria-label="Edit field"
    >
      <Pencil className="h-3.5 w-3.5" />
    </button>
  );
}

// ── FormField with error state and pencil ────────────────────
function FormField({
  label,
  children,
  className,
  error,
  isEditing,
  onToggleEdit,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
  error?: string;
  isEditing: boolean;
  onToggleEdit: () => void;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className ?? ""}`}>
      <div className="flex items-center gap-2">
        <Label className="text-sm font-medium text-foreground flex-1">{label}</Label>
        <EditPencil isEditing={isEditing} onClick={onToggleEdit} />
      </div>
      {children}
      {error && (
        <span className="text-xs text-destructive font-medium">{error}</span>
      )}
    </div>
  );
}

// ── Country codes for phone ─────────────────────────────────
const COUNTRY_CODES = [
  { code: "+1", country: "US/Canada" },
  { code: "+44", country: "UK" },
  { code: "+49", country: "Germany" },
  { code: "+33", country: "France" },
  { code: "+34", country: "Spain" },
  { code: "+39", country: "Italy" },
  { code: "+972", country: "Israel" },
  { code: "+7", country: "Russia" },
  { code: "+86", country: "China" },
  { code: "+81", country: "Japan" },
  { code: "+82", country: "South Korea" },
  { code: "+55", country: "Brazil" },
  { code: "+31", country: "Netherlands" },
  { code: "+48", country: "Poland" },
  { code: "+90", country: "Turkey" },
  { code: "+30", country: "Greece" },
  { code: "+40", country: "Romania" },
  { code: "+36", country: "Hungary" },
  { code: "+46", country: "Sweden" },
  { code: "+971", country: "UAE" },
];

// ── Countries list ──────────────────────────────────────────
const COUNTRIES = [
  "United States", "United Kingdom", "Germany", "France", "Spain", "Italy",
  "Israel", "Russia", "China", "Japan", "South Korea", "Brazil", "Netherlands",
  "Poland", "Turkey", "Greece", "Romania", "Hungary", "Sweden", "UAE",
  "Canada", "Australia", "India", "Mexico", "Argentina", "South Africa",
];

// ── Currency options ────────────────────────────────────────
const CURRENCIES = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "ILS", symbol: "₪", name: "Israeli Shekel" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "CNY", symbol: "¥", name: "Chinese Yuan" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "BRL", symbol: "R$", name: "Brazilian Real" },
  { code: "RUB", symbol: "₽", name: "Russian Ruble" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
];

// ── Simulated existing data (would come from API/DB) ─────────
const EXISTING_DATA = {
  firstName: "Sarah",
  lastName: "Cohen",
  countryCode: "+972",
  phone: "50-1234567",
  country: "Israel",
  city: "Tel Aviv",
  organization: "Organization A",
  email: "sarah.cohen@example.com",
  password: "********",
  education: "Tel Aviv University",
  academicDegree: "ma",
  yearsExperience: "6-10",
  certificationNo: "PSY-2024-1234",
  specializations: ["cbt", "trauma"],
  methodologies: ["cbt", "mindfulness"],
  languages: ["en", "he"],
  currency: "ILS",
  fullSessionPrice: "350",
  shortSessionPrice: "200",
  videoChat: true,
  groupFacilitator: true,
  chatRoutersBuilder: false,
  profilePhoto: null as string | null,
};

// ── Main Component ────────────────────────────────────────────
export function ProfileUpdateContent({ t }: { t: ProfileTranslations }) {
  // Accordion state
  const [personalOpen, setPersonalOpen] = useState(true);
  const [professionalOpen, setProfessionalOpen] = useState(false);

  // Popup state
  const [popup, setPopup] = useState<{ type: "error" | "success"; message: string } | null>(null);

  // Edit state per field
  const [editingFields, setEditingFields] = useState<Record<string, boolean>>({});

  const toggleEdit = (field: string) => {
    setEditingFields((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const isEditing = (field: string) => !!editingFields[field];

  // Personal details
  const [firstName, setFirstName] = useState(EXISTING_DATA.firstName);
  const [lastName, setLastName] = useState(EXISTING_DATA.lastName);
  const [countryCode, setCountryCode] = useState(EXISTING_DATA.countryCode);
  const [phone, setPhone] = useState(EXISTING_DATA.phone);
  const [country, setCountry] = useState(EXISTING_DATA.country);
  const [city, setCity] = useState(EXISTING_DATA.city);
  const [organization, setOrganization] = useState(EXISTING_DATA.organization);
  const [email, setEmail] = useState(EXISTING_DATA.email);
  const [password, setPassword] = useState(EXISTING_DATA.password);

  // Professional info
  const [education, setEducation] = useState(EXISTING_DATA.education);
  const [academicDegree, setAcademicDegree] = useState(EXISTING_DATA.academicDegree);
  const [yearsExperience, setYearsExperience] = useState(EXISTING_DATA.yearsExperience);
  const [certificationNo, setCertificationNo] = useState(EXISTING_DATA.certificationNo);
  const [specializations, setSpecializations] = useState<string[]>(EXISTING_DATA.specializations);
  const [methodologies, setMethodologies] = useState<string[]>(EXISTING_DATA.methodologies);
  const [languages, setLanguages] = useState<string[]>(EXISTING_DATA.languages);
  const [currency, setCurrency] = useState(EXISTING_DATA.currency);
  const [fullSessionPrice, setFullSessionPrice] = useState(EXISTING_DATA.fullSessionPrice);
  const [shortSessionPrice, setShortSessionPrice] = useState(EXISTING_DATA.shortSessionPrice);
  const [videoChat, setVideoChat] = useState(EXISTING_DATA.videoChat);
  const [groupFacilitator, setGroupFacilitator] = useState(EXISTING_DATA.groupFacilitator);
  const [chatRoutersBuilder, setChatRoutersBuilder] = useState(EXISTING_DATA.chatRoutersBuilder);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(EXISTING_DATA.profilePhoto);

  // Error tracking
  const [personalErrors, setPersonalErrors] = useState<Record<string, string>>({});
  const [professionalErrors, setProfessionalErrors] = useState<Record<string, string>>({});

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfilePhoto(url);
    }
  };

  const removePhoto = () => {
    setProfilePhoto(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Phone: allow only digits and common separators while typing
  const handlePhoneChange = (val: string) => {
    setPhone(val);
    if (/^\d+$/.test(val.replace(/[\s\-+()]/g, "")) && val.trim() !== "") {
      setPersonalErrors((prev) => {
        const next = { ...prev };
        delete next.phone;
        return next;
      });
    }
  };

  // Clear field error on change helpers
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

  // ── Validate Personal Details ──
  const validatePersonal = useCallback((): boolean => {
    const errors: Record<string, string> = {};

    if (!firstName.trim()) errors.firstName = " ";
    if (!lastName.trim()) errors.lastName = " ";
    if (!countryCode) errors.countryCode = " ";
    if (!phone.trim()) {
      errors.phone = " ";
    } else {
      const digitsOnly = phone.replace(/[\s\-+()]/g, "");
      if (!/^\d+$/.test(digitsOnly)) {
        errors.phone = t.regPhoneError;
      }
    }
    if (!country) errors.country = " ";
    if (!city.trim()) errors.city = " ";
    if (!organization) errors.organization = " ";
    if (!email.trim()) errors.email = " ";
    if (!password.trim()) errors.password = " ";

    setPersonalErrors(errors);
    return Object.keys(errors).length === 0;
  }, [firstName, lastName, countryCode, phone, country, city, organization, email, password, t]);

  // ── Validate Professional Info ──
  const validateProfessional = useCallback((): boolean => {
    const errors: Record<string, string> = {};

    if (!education.trim()) errors.education = " ";
    if (!academicDegree) errors.academicDegree = " ";
    if (!yearsExperience) errors.yearsExperience = " ";
    if (!certificationNo.trim()) errors.certificationNo = " ";
    if (specializations.length === 0) errors.specializations = " ";
    if (methodologies.length === 0) errors.methodologies = " ";
    if (languages.length === 0) errors.languages = " ";
    if (!currency) errors.currency = " ";
    if (!fullSessionPrice.trim()) errors.fullSessionPrice = " ";
    if (!shortSessionPrice.trim()) errors.shortSessionPrice = " ";

    setProfessionalErrors(errors);
    return Object.keys(errors).length === 0;
  }, [education, academicDegree, yearsExperience, certificationNo, specializations, methodologies, languages, currency, fullSessionPrice, shortSessionPrice]);

  // ── Handle Update (Personal) ──
  const handlePersonalUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = validatePersonal();
    if (!valid) {
      setPopup({ type: "error", message: t.regFixFields });
      return;
    }
    // Reset editing state for personal fields
    setEditingFields((prev) => {
      const next = { ...prev };
      delete next.firstName;
      delete next.lastName;
      delete next.countryCode;
      delete next.phone;
      delete next.country;
      delete next.city;
      delete next.organization;
      delete next.email;
      delete next.password;
      return next;
    });
    setPopup({ type: "success", message: t.regUpdateSuccess });
  };

  // ── Handle Update (Professional) ──
  const handleProfessionalUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = validateProfessional();
    if (!valid) {
      setPopup({ type: "error", message: t.regFixFields });
      return;
    }
    // Reset editing state for professional fields
    setEditingFields((prev) => {
      const next = { ...prev };
      delete next.education;
      delete next.academicDegree;
      delete next.yearsExperience;
      delete next.certificationNo;
      delete next.specializations;
      delete next.methodologies;
      delete next.languages;
      delete next.currency;
      delete next.fullSessionPrice;
      delete next.shortSessionPrice;
      delete next.videoChat;
      delete next.groupFacilitator;
      delete next.chatRoutersBuilder;
      delete next.profilePhoto;
      return next;
    });
    setPopup({ type: "success", message: t.regUpdateSuccess });
  };

  const organizations = [
    "Organization A",
    "Organization B",
    "Organization C",
    "Organization D",
    "Independent",
  ];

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
  const disabledInputClass = "bg-secondary/50 cursor-default opacity-70";

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-4">
      {/* ── Popup ── */}
      {popup && (
        <PopupOverlay
          type={popup.type}
          message={popup.message}
          okLabel={t.regOk}
          onClose={() => setPopup(null)}
        />
      )}

      {/* ── Section 1: Personal Details ── */}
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
          <form onSubmit={handlePersonalUpdate} className="px-5 pb-5" noValidate>
            <div className="border-t border-border pt-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label={t.regFirstName}
                  error={personalErrors.firstName}
                  isEditing={isEditing("firstName")}
                  onToggleEdit={() => toggleEdit("firstName")}
                >
                  <Input
                    placeholder={t.regFirstNamePh}
                    value={firstName}
                    onChange={(e) => { setFirstName(e.target.value); clearPersonalError("firstName"); }}
                    disabled={!isEditing("firstName")}
                    className={`${isEditing("firstName") ? "bg-background" : disabledInputClass} ${personalErrors.firstName ? inputErrorClass : ""}`}
                  />
                </FormField>
                <FormField
                  label={t.regLastName}
                  error={personalErrors.lastName}
                  isEditing={isEditing("lastName")}
                  onToggleEdit={() => toggleEdit("lastName")}
                >
                  <Input
                    placeholder={t.regLastNamePh}
                    value={lastName}
                    onChange={(e) => { setLastName(e.target.value); clearPersonalError("lastName"); }}
                    disabled={!isEditing("lastName")}
                    className={`${isEditing("lastName") ? "bg-background" : disabledInputClass} ${personalErrors.lastName ? inputErrorClass : ""}`}
                  />
                </FormField>
                {/* Phone with Country Code */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <Label className="text-sm font-medium text-foreground flex-1">{t.regPhone}</Label>
                    <EditPencil isEditing={isEditing("phone")} onClick={() => toggleEdit("phone")} />
                  </div>
                  <div className="flex gap-2">
<Select
  value={countryCode}
  onValueChange={(val) => { setCountryCode(val); clearPersonalError("countryCode"); }}
>
                      <SelectTrigger className={`w-28 ${isEditing("phone") ? "bg-background" : disabledInputClass} ${personalErrors.countryCode ? "border-destructive ring-1 ring-destructive/30" : ""}`}>
                        <SelectValue placeholder={t.regSelectCountryCode} />
                      </SelectTrigger>
                      <SelectContent>
                        {COUNTRY_CODES.map((c) => (
                          <SelectItem key={c.code} value={c.code}>
                            {c.code}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      type="tel"
                      placeholder={t.regPhonePh}
                      value={phone}
                      onChange={(e) => { handlePhoneChange(e.target.value); clearPersonalError("phone"); }}
                      disabled={!isEditing("phone")}
                      className={`flex-1 ${isEditing("phone") ? "bg-background" : disabledInputClass} ${personalErrors.phone ? inputErrorClass : ""}`}
                    />
                  </div>
                  {personalErrors.phone && (
                    <span className="text-xs text-destructive font-medium">{personalErrors.phone}</span>
                  )}
                </div>
                {/* Country & City - Same Row */}
                <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    label={t.regCountry}
                    error={personalErrors.country}
                    isEditing={isEditing("country")}
                    onToggleEdit={() => toggleEdit("country")}
                  >
<Select
  value={country}
  onValueChange={(val) => { setCountry(val); clearPersonalError("country"); }}
>
                      <SelectTrigger className={`${isEditing("country") ? "bg-background" : disabledInputClass} ${personalErrors.country ? "border-destructive ring-1 ring-destructive/30" : ""}`}>
                        <SelectValue placeholder={t.regSelectCountry} />
                      </SelectTrigger>
                      <SelectContent>
                        {COUNTRIES.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                  <FormField
                    label={t.regCity}
                    error={personalErrors.city}
                    isEditing={isEditing("city")}
                    onToggleEdit={() => toggleEdit("city")}
                  >
                    <Input
                      placeholder={t.regCityPh}
                      value={city}
                      onChange={(e) => { setCity(e.target.value); clearPersonalError("city"); }}
                      disabled={!isEditing("city")}
                      className={`${isEditing("city") ? "bg-background" : disabledInputClass} ${personalErrors.city ? inputErrorClass : ""}`}
                    />
                  </FormField>
                </div>
                {/* Organization - Full Width */}
                <div className="sm:col-span-2">
                  <FormField
                    label={t.regOrganization}
                    error={personalErrors.organization}
                    isEditing={isEditing("organization")}
                    onToggleEdit={() => toggleEdit("organization")}
                  >
<Select
  value={organization}
  onValueChange={(val) => { setOrganization(val); clearPersonalError("organization"); }}
>
                      <SelectTrigger className={`w-full ${isEditing("organization") ? "bg-background" : disabledInputClass} ${personalErrors.organization ? "border-destructive ring-1 ring-destructive/30" : ""}`}>
                        <SelectValue placeholder={t.regSelectOrganization} />
                      </SelectTrigger>
                      <SelectContent>
                        {organizations.map((org) => (
                          <SelectItem key={org} value={org}>
                            {org}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                </div>
                <FormField
                  label={t.regEmail}
                  error={personalErrors.email}
                  isEditing={isEditing("email")}
                  onToggleEdit={() => toggleEdit("email")}
                >
                  <Input
                    type="email"
                    placeholder={t.regEmailPh}
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); clearPersonalError("email"); }}
                    disabled={!isEditing("email")}
                    className={`${isEditing("email") ? "bg-background" : disabledInputClass} ${personalErrors.email ? inputErrorClass : ""}`}
                  />
                </FormField>
                <FormField
                  label={t.regPassword}
                  error={personalErrors.password}
                  isEditing={isEditing("password")}
                  onToggleEdit={() => toggleEdit("password")}
                >
                  <Input
                    type="password"
                    placeholder={t.regPasswordPh}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); clearPersonalError("password"); }}
                    disabled={!isEditing("password")}
                    className={`${isEditing("password") ? "bg-background" : disabledInputClass} ${personalErrors.password ? inputErrorClass : ""}`}
                  />
                </FormField>
              </div>
              <div className="flex justify-end mt-5">
                <Button type="submit">{t.regUpdate}</Button>
              </div>
            </div>
          </form>
        )}
      </section>

      {/* ── Section 2: Professional Information ���─ */}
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
          <form onSubmit={handleProfessionalUpdate} className="px-5 pb-5" noValidate>
            <div className="border-t border-border pt-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label={t.regEducation}
                  error={professionalErrors.education}
                  isEditing={isEditing("education")}
                  onToggleEdit={() => toggleEdit("education")}
                >
                  <Input
                    placeholder={t.regEducationPh}
                    value={education}
                    onChange={(e) => { setEducation(e.target.value); clearProfessionalError("education"); }}
                    disabled={!isEditing("education")}
                    className={`${isEditing("education") ? "bg-background" : disabledInputClass} ${professionalErrors.education ? inputErrorClass : ""}`}
                  />
                </FormField>
                <FormField
                  label={t.regAcademicDegree}
                  error={professionalErrors.academicDegree}
                  isEditing={isEditing("academicDegree")}
                  onToggleEdit={() => toggleEdit("academicDegree")}
                >
<Select
  value={academicDegree}
  onValueChange={(val) => { setAcademicDegree(val); clearProfessionalError("academicDegree"); }}
>
                    <SelectTrigger className={`${isEditing("academicDegree") ? "bg-background" : disabledInputClass} ${professionalErrors.academicDegree ? "border-destructive ring-1 ring-destructive/30" : ""}`}>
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
                <FormField
                  label={t.regYearsExperience}
                  error={professionalErrors.yearsExperience}
                  isEditing={isEditing("yearsExperience")}
                  onToggleEdit={() => toggleEdit("yearsExperience")}
                >
<Select
  value={yearsExperience}
  onValueChange={(val) => { setYearsExperience(val); clearProfessionalError("yearsExperience"); }}
>
                    <SelectTrigger className={`${isEditing("yearsExperience") ? "bg-background" : disabledInputClass} ${professionalErrors.yearsExperience ? "border-destructive ring-1 ring-destructive/30" : ""}`}>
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
                <FormField
                  label={t.regCertificationNo}
                  error={professionalErrors.certificationNo}
                  isEditing={isEditing("certificationNo")}
                  onToggleEdit={() => toggleEdit("certificationNo")}
                >
                  <Input
                    placeholder={t.regCertificationPh}
                    value={certificationNo}
                    onChange={(e) => { setCertificationNo(e.target.value); clearProfessionalError("certificationNo"); }}
                    disabled={!isEditing("certificationNo")}
                    className={`${isEditing("certificationNo") ? "bg-background" : disabledInputClass} ${professionalErrors.certificationNo ? inputErrorClass : ""}`}
                  />
                </FormField>
                <FormField
                  label={t.regMainSpecialization}
                  className="sm:col-span-2"
                  error={professionalErrors.specializations}
                  isEditing={isEditing("specializations")}
                  onToggleEdit={() => toggleEdit("specializations")}
                >
                  <MultiSelect
                    options={specOptions}
                    selected={specializations}
                    onChange={(val) => { setSpecializations(val); clearProfessionalError("specializations"); }}
                    placeholder={t.regSelectSpecializations}
                    hasError={!!professionalErrors.specializations}
                    disabled={!isEditing("specializations")}
                  />
                </FormField>
                <FormField
                  label={t.regWorkingMethodologies}
                  className="sm:col-span-2"
                  error={professionalErrors.methodologies}
                  isEditing={isEditing("methodologies")}
                  onToggleEdit={() => toggleEdit("methodologies")}
                >
                  <MultiSelect
                    options={methodOptions}
                    selected={methodologies}
                    onChange={(val) => { setMethodologies(val); clearProfessionalError("methodologies"); }}
                    placeholder={t.regSelectMethodologies}
                    hasError={!!professionalErrors.methodologies}
                    disabled={!isEditing("methodologies")}
                  />
                </FormField>
                <FormField
                  label={t.regLanguages}
                  className="sm:col-span-2"
                  error={professionalErrors.languages}
                  isEditing={isEditing("languages")}
                  onToggleEdit={() => toggleEdit("languages")}
                >
                  <MultiSelect
                    options={langOptions}
                    selected={languages}
                    onChange={(val) => { setLanguages(val); clearProfessionalError("languages"); }}
                    placeholder={t.regSelectLanguages}
                    max={3}
                    hasError={!!professionalErrors.languages}
                    disabled={!isEditing("languages")}
                  />
                </FormField>
              </div>

              {/* Pricing */}
              <div className="mt-5 pt-4 border-t border-border">
                <h4 className="text-sm font-semibold text-foreground mb-3">
                  {t.regPricing}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField
                    label={t.regCurrency}
                    error={professionalErrors.currency}
                    isEditing={isEditing("currency")}
                    onToggleEdit={() => toggleEdit("currency")}
                  >
<Select
  value={currency}
  onValueChange={(val) => { setCurrency(val); clearProfessionalError("currency"); }}
>
                      <SelectTrigger className={`${isEditing("currency") ? "bg-background" : disabledInputClass} ${professionalErrors.currency ? "border-destructive ring-1 ring-destructive/30" : ""}`}>
                        <SelectValue placeholder={t.regSelectCurrency} />
                      </SelectTrigger>
                      <SelectContent>
                        {CURRENCIES.map((c) => (
                          <SelectItem key={c.code} value={c.code}>
                            {c.symbol} {c.code}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                  <FormField
                    label={t.regFullSession}
                    error={professionalErrors.fullSessionPrice}
                    isEditing={isEditing("fullSessionPrice")}
                    onToggleEdit={() => toggleEdit("fullSessionPrice")}
                  >
                    <Input
                      type="number"
                      min="0"
                      placeholder={t.regFullSessionPh}
                      value={fullSessionPrice}
                      onChange={(e) => { setFullSessionPrice(e.target.value); clearProfessionalError("fullSessionPrice"); }}
                      disabled={!isEditing("fullSessionPrice")}
                      className={`${isEditing("fullSessionPrice") ? "bg-background" : disabledInputClass} ${professionalErrors.fullSessionPrice ? inputErrorClass : ""}`}
                    />
                  </FormField>
                  <FormField
                    label={t.regShortSession}
                    error={professionalErrors.shortSessionPrice}
                    isEditing={isEditing("shortSessionPrice")}
                    onToggleEdit={() => toggleEdit("shortSessionPrice")}
                  >
                    <Input
                      type="number"
                      min="0"
                      placeholder={t.regShortSessionPh}
                      value={shortSessionPrice}
                      onChange={(e) => { setShortSessionPrice(e.target.value); clearProfessionalError("shortSessionPrice"); }}
                      disabled={!isEditing("shortSessionPrice")}
                      className={`${isEditing("shortSessionPrice") ? "bg-background" : disabledInputClass} ${professionalErrors.shortSessionPrice ? inputErrorClass : ""}`}
                    />
                  </FormField>
                </div>
              </div>

              {/* Toggles */}
              <div className="mt-5 pt-4 border-t border-border">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between rounded-lg border border-input bg-background px-4 py-3">
                    <div className="flex items-center gap-2 flex-1">
                      <Label className="text-sm font-medium text-foreground cursor-pointer">
                        {t.regVideoChat}
                      </Label>
                      <EditPencil isEditing={isEditing("videoChat")} onClick={() => toggleEdit("videoChat")} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {videoChat ? t.regYes : t.regNo}
                      </span>
                      <Switch
                        checked={videoChat}
                        onCheckedChange={setVideoChat}
                        disabled={!isEditing("videoChat")}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-input bg-background px-4 py-3">
                    <div className="flex items-center gap-2 flex-1">
                      <Label className="text-sm font-medium text-foreground cursor-pointer">
                        {t.regGroupFacilitator}
                      </Label>
                      <EditPencil isEditing={isEditing("groupFacilitator")} onClick={() => toggleEdit("groupFacilitator")} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {groupFacilitator ? t.regYes : t.regNo}
                      </span>
                      <Switch
                        checked={groupFacilitator}
                        onCheckedChange={setGroupFacilitator}
                        disabled={!isEditing("groupFacilitator")}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-input bg-background px-4 py-3">
                    <div className="flex items-center gap-2 flex-1">
                      <Label className="text-sm font-medium text-foreground cursor-pointer">
                        {t.regChatRoutersBuilder}
                      </Label>
                      <EditPencil isEditing={isEditing("chatRoutersBuilder")} onClick={() => toggleEdit("chatRoutersBuilder")} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {chatRoutersBuilder ? t.regYes : t.regNo}
                      </span>
                      <Switch
                        checked={chatRoutersBuilder}
                        onCheckedChange={setChatRoutersBuilder}
                        disabled={!isEditing("chatRoutersBuilder")}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Photo */}
              <div className="mt-5 pt-4 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Label className="text-sm font-medium text-foreground">
                    {t.regProfilePhoto}
                  </Label>
                  <EditPencil isEditing={isEditing("profilePhoto")} onClick={() => toggleEdit("profilePhoto")} />
                </div>
                <div className="flex items-center gap-4">
                  {profilePhoto ? (
                    <div className="relative">
                      <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-primary/20">
                        <Image
                          src={profilePhoto}
                          alt="Profile"
                          width={80}
                          height={80}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      {isEditing("profilePhoto") && (
                        <button
                          type="button"
                          onClick={removePhoto}
                          className="absolute -top-1 -end-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
                          aria-label="Remove photo"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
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
                      disabled={!isEditing("profilePhoto")}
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
                <Button type="submit">{t.regUpdate}</Button>
              </div>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
