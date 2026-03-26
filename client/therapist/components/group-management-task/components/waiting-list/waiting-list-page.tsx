"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useLanguage } from "@/lib/users-list/language-context";
import { mockUsers } from "@/lib/users-list/mock-users";
import type { User } from "@/lib/users-list/mock-users";
import type { Language } from "@/lib/users-list/translations";
import { Filters } from "./filters";
import { UserTable } from "./user-table";
import { LanguageSwitcher } from "./language-switcher";
import { Users, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

const USERS_STATUS_OVERRIDES_KEY = "users_status_overrides";

type StatusOverrides = Record<string, User["status"]>;

export function WaitingListPage() {
  const { t, dir } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();

  const returnTo = searchParams.get("return");
  const mode = searchParams.get("mode");
  const targetGroupId = searchParams.get("groupId");

  const handleBack = () => {
    if (returnTo === "group-management") {
      const url =
        mode === "new"
          ? "/therapist/group-management?showNewGroup=1"
          : targetGroupId
            ? `/therapist/group-management?focusGroupId=${targetGroupId}`
            : "/therapist/group-management";
      router.push(url);
    } else {
      router.back();
    }
  };

  const [userStatus, setUserStatus] = useState<"all" | "inGroups" | "inPersonal" | "onWaiting" | "nonActive">("all");
  const [ageFrom, setAgeFrom] = useState<number>(0);
  const [ageTo, setAgeTo] = useState<number>(0);
  const [selectedGender, setSelectedGender] = useState<"all" | "male" | "female" | "other">("all");
  const [selectedLanguage, setSelectedLanguage] = useState<Language | "all">("all");
  const [profileScoreRange, setProfileScoreRange] = useState<[number, number]>([1, 10]);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  const [addedToGroupIds, setAddedToGroupIds] = useState<string[]>([]);
  const [statusOverrides, setStatusOverrides] = useState<StatusOverrides>({});
  const [isAddingToGroup, setIsAddingToGroup] = useState(false);
  const [addingUserName, setAddingUserName] = useState<string>("");

  const markUserAsInGroups = useCallback((userId: string) => {
    setStatusOverrides((prev) => {
      const next = { ...prev, [userId]: "inGroups" as const };
      if (typeof window !== "undefined") {
        window.localStorage.setItem(USERS_STATUS_OVERRIDES_KEY, JSON.stringify(next));
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem(USERS_STATUS_OVERRIDES_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as StatusOverrides;
      setStatusOverrides(parsed);
    } catch {
      // ignore parse error
    }
  }, []);

  useEffect(() => {
    if (returnTo !== "group-management" || mode !== "new" || typeof window === "undefined") return;
    const raw = window.localStorage.getItem("gm_new_group_draft");
    if (!raw) return;
    try {
      const draft = JSON.parse(raw) as { existingMembers?: { id: string }[] };
      const ids = (draft.existingMembers ?? []).map((m) => m.id);
      setAddedToGroupIds(ids);
    } catch {
      // ignore
    }
  }, [returnTo, mode]);

  const usersWithEffectiveStatus = useMemo((): User[] => {
    return mockUsers.map((u) => {
      const overrideStatus = statusOverrides[u.id];
      if (overrideStatus) {
        return { ...u, status: overrideStatus };
      }
      if (addedToGroupIds.includes(u.id)) {
        return { ...u, status: "inGroups" as const };
      }
      return u;
    });
  }, [addedToGroupIds, statusOverrides]);

  const statusCounts = useMemo(() => {
    return {
      all: usersWithEffectiveStatus.length,
      inGroups: usersWithEffectiveStatus.filter((u) => u.status === "inGroups").length,
      inPersonal: usersWithEffectiveStatus.filter((u) => u.status === "inPersonal").length,
      onWaiting: usersWithEffectiveStatus.filter((u) => u.status === "onWaiting").length,
      nonActive: usersWithEffectiveStatus.filter((u) => u.status === "nonActive").length,
    };
  }, [usersWithEffectiveStatus]);

  const filteredUsers = useMemo(() => {
    return usersWithEffectiveStatus.filter((user) => {
      if (userStatus !== "all" && user.status !== userStatus) return false;
      if (ageFrom > 0 && user.age < ageFrom) return false;
      if (ageTo > 0 && user.age > ageTo) return false;
      if (selectedGender !== "all" && user.gender !== selectedGender) return false;
      if (selectedLanguage !== "all" && user.language !== selectedLanguage) return false;

      const minScore = profileScoreRange[0] * 10;
      const maxScore = profileScoreRange[1] * 10;
      if (user.profileScore < minScore || user.profileScore > maxScore) return false;

      return true;
    });
  }, [usersWithEffectiveStatus, userStatus, ageFrom, ageTo, selectedGender, selectedLanguage, profileScoreRange]);

  useEffect(() => {
    setCurrentPage(1);
  }, [userStatus, ageFrom, ageTo, selectedGender, selectedLanguage, profileScoreRange]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredUsers, currentPage, itemsPerPage]);

  const handleClearFilters = useCallback(() => {
    setUserStatus("all");
    setAgeFrom(0);
    setAgeTo(0);
    setSelectedGender("all");
    setSelectedLanguage("all");
    setProfileScoreRange([1, 10]);
    setCurrentPage(1);
  }, []);

  const handleAction = useCallback(
    async (userId: string, action: string) => {
      if (action === "add" && returnTo === "group-management" && mode === "new" && typeof window !== "undefined") {
        const user = mockUsers.find((u) => u.id === userId);
        if (!user) return;
        setAddingUserName(user.fullName);
        setIsAddingToGroup(true);
        const raw = window.localStorage.getItem("gm_new_group_draft");
        if (raw) {
          try {
            const draft = JSON.parse(raw) as { existingMembers?: { id: string; name: string; email: string; phone: string }[] };
            const existing = draft.existingMembers ?? [];
            if (existing.some((m) => m.id === user.id)) {
                  router.push("/therapist/group-management?showNewGroup=1&openNewGroupMembers=1");
              return;
            }
            const updated = {
              ...draft,
              existingMembers: [
                ...existing,
                { id: user.id, name: user.fullName, email: user.email, phone: user.phone },
              ],
            };
            window.localStorage.setItem("gm_new_group_draft", JSON.stringify(updated));
            setAddedToGroupIds((prev) => (prev.includes(user.id) ? prev : [...prev, user.id]));
            markUserAsInGroups(user.id);
          } catch {
            // ignore parse error
          }
        }
        router.push("/therapist/group-management?showNewGroup=1&openNewGroupMembers=1");
        return;
      }

      if (action === "add" && returnTo === "group-management" && targetGroupId) {
        const user = mockUsers.find((u) => u.id === userId);
        if (!user) return;

        setAddingUserName(user.fullName);
        setIsAddingToGroup(true);
        try {
          const groupRes = await fetch(`/api/groups/${targetGroupId}`);
          if (!groupRes.ok) throw new Error("Failed to load target group");

          const group = (await groupRes.json()) as {
            members: Array<{
              name: string;
              email: string;
              phone: string;
              role: string;
              joined: string;
              actions?: number;
              rejectedActions?: number;
              status: "candidate" | "confirmed" | "rejected";
              mentalProfile?: unknown;
            }>;
          };

          const alreadyInGroup = (group.members ?? []).some(
            (m) => m.email.toLowerCase() === user.email.toLowerCase()
          );

          if (!alreadyInGroup) {
            const today = new Date().toISOString().slice(0, 10);
            const members = [
              ...(group.members ?? []).map((m) => ({
                name: m.name,
                email: m.email,
                phone: m.phone,
                role: m.role,
                joined: m.joined,
                actions: m.actions ?? 0,
                rejectedActions: m.rejectedActions ?? 0,
                status: m.status,
                mentalProfile: m.mentalProfile,
              })),
              {
                name: user.fullName,
                email: user.email,
                phone: user.phone,
                role: "Member",
                joined: today,
                actions: 0,
                rejectedActions: 0,
                status: "candidate" as const,
              },
            ];

            const patchRes = await fetch(`/api/groups/${targetGroupId}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ members }),
            });

            if (!patchRes.ok) throw new Error("Failed to add user to group");
          }

          markUserAsInGroups(user.id);
          router.push(`/therapist/group-management?focusGroupId=${targetGroupId}&openMembers=1`);
          return;
        } catch (error) {
          console.error("Failed to add user to group:", error);
          alert("Failed to add user to this group. Please try again.");
          setIsAddingToGroup(false);
          setAddingUserName("");
          return;
        }
      }

      console.log(`Action "${action}" confirmed for user: ${userId}`);
    },
    [returnTo, mode, targetGroupId, markUserAsInGroups, router]
  );

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      {isAddingToGroup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[1px]">
          <div className="rounded-xl border border-border bg-card px-5 py-4 shadow-xl">
            <div className="flex items-center gap-3 text-sm text-foreground">
              <Spinner className="size-5" />
              <span>
                {t("addingUserToGroup")}
                {addingUserName ? `: ${addingUserName}` : ""}...
              </span>
            </div>
          </div>
        </div>
      )}
      <header className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center">
                <Users className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-white text-balance">{t("title")}</h1>
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
        <div className="flex justify-start">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center justify-center rounded-md bg-secondary px-4 py-2 text-xs sm:text-sm font-medium text-foreground hover:bg-secondary/80 border border-border transition-colors"
          >
            {t("back")}
          </button>
        </div>

        <Filters
          userStatus={userStatus}
          setUserStatus={setUserStatus}
          statusCounts={statusCounts}
          ageFrom={ageFrom}
          ageTo={ageTo}
          setAgeFrom={setAgeFrom}
          setAgeTo={setAgeTo}
          selectedGender={selectedGender}
          setSelectedGender={setSelectedGender}
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
          profileScoreRange={profileScoreRange}
          setProfileScoreRange={setProfileScoreRange}
          onClearFilters={handleClearFilters}
        />

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <p>
            {t("showing")} <span className="font-semibold text-foreground">{filteredUsers.length}</span> {t("of")}{" "}
            <span className="font-semibold text-foreground">{usersWithEffectiveStatus.length}</span> {t("users")}
          </p>
        </div>

        <UserTable users={paginatedUsers} onAction={handleAction} />

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 py-4 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="h-8 px-3 text-xs"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline ml-1">{t("previous")}</span>
            </Button>

            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className="h-8 w-8 p-0 text-xs"
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="h-8 px-3 text-xs"
            >
              <span className="hidden sm:inline mr-1">{t("next")}</span>
              <ChevronRight className="h-4 w-4" />
            </Button>

            <span className="text-xs text-muted-foreground ml-2">
              {t("page")} {currentPage} / {totalPages}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

