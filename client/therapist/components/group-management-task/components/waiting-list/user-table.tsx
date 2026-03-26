"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useLanguage } from "@/lib/users-list/language-context";
import { languageNames } from "@/lib/users-list/translations";
import type { User } from "@/lib/users-list/mock-users";
import { Brain, UserPlus, UserCheck, UserX, User as UserIcon, Mail, Phone } from "lucide-react";
import { MentalProfileModal } from "./mental-profile-modal";

interface UserTableProps {
  users: User[];
  onAction: (userId: string, action: string) => void;
}

interface ConfirmPopoverProps {
  trigger: React.ReactNode;
  message: string;
  onConfirm: () => void;
  confirmLabel: string;
  cancelLabel: string;
}

function ConfirmPopover({ trigger, message, onConfirm, confirmLabel, cancelLabel }: ConfirmPopoverProps) {
  const [open, setOpen] = useState(false);

  const handleConfirm = () => {
    onConfirm();
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent className="w-64 p-3" align="center">
        <p className="text-sm text-foreground mb-3">{message}</p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 h-7 text-xs"
            onClick={() => setOpen(false)}
          >
            {cancelLabel}
          </Button>
          <Button size="sm" className="flex-1 h-7 text-xs" onClick={handleConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function UserTable({ users, onAction }: UserTableProps) {
  const { t, dir } = useLanguage();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [mentalProfileOpen, setMentalProfileOpen] = useState(false);

  const handleOpenMentalProfile = (user: User) => {
    setSelectedUser(user);
    setMentalProfileOpen(true);
  };

  const getGenderLabel = (gender: User["gender"]) => {
    switch (gender) {
      case "male":
        return t("male");
      case "female":
        return t("female");
      case "other":
        return t("other");
      default:
        return gender;
    }
  };

  const getStatusLabel = (status: User["status"]) => {
    switch (status) {
      case "inGroups":
        return t("inGroups");
      case "inPersonal":
        return t("inPersonal");
      case "onWaiting":
        return t("onWaiting");
      case "nonActive":
        return t("nonActive");
      default:
        return status;
    }
  };

  const getStatusColor = (status: User["status"]) => {
    switch (status) {
      case "inGroups":
        return "bg-emerald-100 text-emerald-700";
      case "inPersonal":
        return "bg-blue-100 text-blue-700";
      case "onWaiting":
        return "bg-amber-100 text-amber-700";
      case "nonActive":
        return "bg-gray-100 text-gray-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-600";
    if (score >= 75) return "text-blue-600";
    if (score >= 60) return "text-amber-600";
    return "text-red-600";
  };

  const getScoreFromPercent = (score: number) => {
    return Math.round(score / 10);
  };

  if (users.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 text-center" dir={dir}>
        <UserIcon className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
        <p className="text-muted-foreground">{t("noResults")}</p>
      </div>
    );
  }

  return (
    <>
      <MentalProfileModal user={selectedUser} open={mentalProfileOpen} onOpenChange={setMentalProfileOpen} />
      <div className="space-y-2" dir={dir}>
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-card border border-border rounded-lg p-3 hover:border-primary/30 transition-colors"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="font-mono text-xs text-muted-foreground w-16">{user.id}</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                {user.days}d
              </span>
              <span className="font-medium text-foreground">{user.fullName}</span>
              <span className="text-muted-foreground text-xs">{getGenderLabel(user.gender)}</span>
              <span className="text-foreground text-xs">{user.age}y</span>
              <span className="text-muted-foreground text-xs">{languageNames[user.language]}</span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                  user.status
                )}`}
              >
                {getStatusLabel(user.status)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs">
              <a
                href={`mailto:${user.email}`}
                className="text-primary hover:underline flex items-center gap-1"
              >
                <Mail className="h-3 w-3" />
                <span className="truncate max-w-[180px]">{user.email}</span>
              </a>
              <a
                href={`tel:${user.phone}`}
                className="text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                <Phone className="h-3 w-3" />
                {user.phone}
              </a>
              <span className="text-muted-foreground">
                {t("score")}:{" "}
                <span className={`font-semibold ${getScoreColor(user.profileScore)}`}>
                  {getScoreFromPercent(user.profileScore)}/10
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mt-2 pt-2 border-t border-border">
              <ConfirmPopover
                trigger={
                  <Button variant="outline" size="sm" className="h-7 px-2 text-xs gap-1">
                    <Brain className="h-3 w-3" />
                    <span className="hidden sm:inline">{t("mentalProfile")}</span>
                    <span className="sm:hidden">Profile</span>
                  </Button>
                }
                message={t("confirmMentalProfile")}
                onConfirm={() => handleOpenMentalProfile(user)}
                confirmLabel={t("confirm")}
                cancelLabel={t("cancel")}
              />
              <ConfirmPopover
                trigger={
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 px-2 text-xs gap-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  >
                    <UserPlus className="h-3 w-3" />
                    {t("invite")}
                  </Button>
                }
                message={t("confirmInvite")}
                onConfirm={() => onAction(user.id, "invite")}
                confirmLabel={t("confirm")}
                cancelLabel={t("cancel")}
              />
              <ConfirmPopover
                trigger={
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 px-2 text-xs gap-1 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                  >
                    <UserCheck className="h-3 w-3" />
                    {t("add")}
                  </Button>
                }
                message={t("confirmAdd")}
                onConfirm={() => onAction(user.id, "add")}
                confirmLabel={t("confirm")}
                cancelLabel={t("cancel")}
              />
              <ConfirmPopover
                trigger={
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 px-2 text-xs gap-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <UserX className="h-3 w-3" />
                    {t("ignore")}
                  </Button>
                }
                message={t("confirmIgnore")}
                onConfirm={() => onAction(user.id, "ignore")}
                confirmLabel={t("confirm")}
                cancelLabel={t("cancel")}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

