"use client";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/lib/users-list/language-context";
import { languageNames, type Language } from "@/lib/users-list/translations";
import { X } from "lucide-react";

type GenderFilter = "all" | "male" | "female" | "other";
type UserStatusFilter = "all" | "inGroups" | "inPersonal" | "onWaiting" | "nonActive";

interface StatusCounts {
  all: number;
  inGroups: number;
  inPersonal: number;
  onWaiting: number;
  nonActive: number;
}

interface FiltersProps {
  userStatus: UserStatusFilter;
  setUserStatus: (value: UserStatusFilter) => void;
  statusCounts: StatusCounts;
  ageFrom: number;
  ageTo: number;
  setAgeFrom: (value: number) => void;
  setAgeTo: (value: number) => void;
  selectedGender: GenderFilter;
  setSelectedGender: (value: GenderFilter) => void;
  selectedLanguage: Language | "all";
  setSelectedLanguage: (value: Language | "all") => void;
  profileScoreRange: [number, number];
  setProfileScoreRange: (value: [number, number]) => void;
  onClearFilters: () => void;
}

export function Filters({
  userStatus,
  setUserStatus,
  statusCounts,
  ageFrom,
  ageTo,
  setAgeFrom,
  setAgeTo,
  selectedGender,
  setSelectedGender,
  selectedLanguage,
  setSelectedLanguage,
  profileScoreRange,
  setProfileScoreRange,
  onClearFilters,
}: FiltersProps) {
  const { t, dir } = useLanguage();

  return (
    <div className="bg-card border border-border rounded-lg p-3 md:p-4" dir={dir}>
      <div className="flex justify-center mb-3">
        <span className="text-sm font-semibold text-foreground">{t("filters")}</span>
      </div>

      <div className="flex flex-wrap items-end gap-4 justify-center">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-muted-foreground">{t("userStatus")}</label>
          <Select value={userStatus} onValueChange={(value) => setUserStatus(value as UserStatusFilter)}>
            <SelectTrigger className="w-32 h-8 text-xs px-2">
              <SelectValue placeholder={t("allUsers")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                {t("allUsers")} ({statusCounts.all})
              </SelectItem>
              <SelectItem value="inGroups">
                {t("inGroups")} ({statusCounts.inGroups})
              </SelectItem>
              <SelectItem value="inPersonal">
                {t("inPersonal")} ({statusCounts.inPersonal})
              </SelectItem>
              <SelectItem value="onWaiting">
                {t("onWaiting")} ({statusCounts.onWaiting})
              </SelectItem>
              <SelectItem value="nonActive">
                {t("nonActive")} ({statusCounts.nonActive})
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-muted-foreground">
            {t("age")} ({ageFrom || 0}-{ageTo || 99})
          </label>
          <div className="w-28 pt-1">
            <Slider
              value={[ageFrom || 0, ageTo || 99]}
              onValueChange={(value) => {
                setAgeFrom(value[0]);
                setAgeTo(value[1]);
              }}
              min={0}
              max={99}
              step={1}
              minStepsBetweenThumbs={1}
              className="w-full"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-muted-foreground">{t("gender")}</label>
          <Select value={selectedGender} onValueChange={(value) => setSelectedGender(value as GenderFilter)}>
            <SelectTrigger className="w-20 h-8 text-xs px-2">
              <SelectValue placeholder={t("all")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("all")}</SelectItem>
              <SelectItem value="male">{t("male")}</SelectItem>
              <SelectItem value="female">{t("female")}</SelectItem>
              <SelectItem value="other">{t("other")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-muted-foreground">{t("language")}</label>
          <Select
            value={selectedLanguage}
            onValueChange={(value) => setSelectedLanguage(value as Language | "all")}
          >
            <SelectTrigger className="w-20 h-8 text-xs px-2">
              <SelectValue placeholder={t("all")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("all")}</SelectItem>
              {Object.entries(languageNames).map(([code, name]) => (
                <SelectItem key={code} value={code}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-muted-foreground">
            {t("profileScores")} ({profileScoreRange[0]}-{profileScoreRange[1]})
          </label>
          <div className="w-24 pt-1">
            <Slider
              value={profileScoreRange}
              onValueChange={(value) => setProfileScoreRange(value as [number, number])}
              min={1}
              max={10}
              step={1}
              className="w-full"
            />
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground"
        >
          <X className="h-3 w-3" />
          <span className="hidden sm:inline ml-1">{t("clearFilters")}</span>
        </Button>
      </div>
    </div>
  );
}

