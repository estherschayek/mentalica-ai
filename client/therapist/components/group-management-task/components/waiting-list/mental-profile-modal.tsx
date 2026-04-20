"use client";

import { useState } from "react";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/users-list/language-context";
import type { User } from "@/lib/users-list/mock-users";
import type { DateRange } from "react-day-picker";

interface MentalProfileModalProps {
  user: User | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const profileSections = [
  {
    title: "Emotions",
    items: [
      { key: "anxiety", label: "Anxiety" },
      { key: "depression", label: "Depression" },
      { key: "anger", label: "Anger" },
      { key: "loneliness", label: "Loneliness" },
      { key: "identity", label: "Identity" },
      { key: "shameGuilty", label: "Shame, Guilty" },
      { key: "confusion", label: "Confusion" },
    ],
  },
  {
    title: "Relationships",
    items: [
      { key: "home", label: "Home" },
      { key: "family", label: "Family" },
      { key: "work", label: "Work" },
      { key: "social", label: "Social" },
      { key: "closeFriends", label: "Close Friends" },
    ],
  },
  {
    title: "Personal Needs",
    items: [
      { key: "connection", label: "Connection" },
      { key: "safety", label: "Safety" },
      { key: "autonomy", label: "Autonomy" },
      { key: "competence", label: "Competence" },
      { key: "purposeMeaning", label: "Purpose, Meaning" },
      { key: "selfWorth", label: "Self-Worth" },
    ],
  },
  {
    title: "Physical Status",
    items: [
      { key: "sleep", label: "Sleep" },
      { key: "energy", label: "Energy" },
      { key: "appetite", label: "Appetite" },
      { key: "exercise", label: "Exercise" },
      { key: "health", label: "Health" },
    ],
  },
  {
    title: "Behavior Patterns",
    items: [
      { key: "impulsivity", label: "Impulsivity" },
      { key: "avoidance", label: "Avoidance" },
      { key: "addiction", label: "Addiction" },
      { key: "selfHarm", label: "Self-Harm" },
      { key: "communication", label: "Communication" },
      { key: "coping", label: "Coping" },
    ],
  },
];

const generateMentalProfileData = (user: User) => {
  const seed = user.profileScore;
  const scores: Record<string, { start: number; end: number; change: number }> = {};
  let index = 0;

  profileSections.forEach((section) => {
    section.items.forEach((item) => {
      const startScore = Math.round((seed * (0.3 + index * 0.05) + index * 5) % 10) || 5;
      const changeAmount = Math.round((seed * (0.2 + index * 0.03) + index) % 5) - 2;
      const endScore = Math.max(0, Math.min(10, startScore + changeAmount));
      scores[item.key] = {
        start: startScore,
        end: endScore,
        change: endScore - startScore,
      };
      index++;
    });
  });

  return scores;
};

const ChangeIndicator = ({ change }: { change: number }) => {
  if (change === 0) return null;

  const isPositive = change > 0;
  const arrow = isPositive ? "↑" : "↓";
  const colorClass = isPositive ? "text-green-600" : "text-red-600";

  return (
    <span className={`text-xs ml-1 ${colorClass}`}>
      {arrow}
      {Math.abs(change)}
    </span>
  );
};

const getDefaultDateRange = (): DateRange => {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - 3);
  return { from: startDate, to: endDate };
};

export function MentalProfileModal({ user, open, onOpenChange }: MentalProfileModalProps) {
  const { dir } = useLanguage();
  const [dateRange, setDateRange] = useState<DateRange | undefined>(getDefaultDateRange());
  const [datePickerOpen, setDatePickerOpen] = useState(false);

  if (!user) return null;

  const profileData = generateMentalProfileData(user);

  const formatDateRange = () => {
    if (!dateRange?.from) return "Select period";
    if (!dateRange.to) return format(dateRange.from, "MMM d, yyyy");
    return `${format(dateRange.from, "MMM d, yyyy")} - ${format(dateRange.to, "MMM d, yyyy")}`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xs w-[320px] max-h-[90vh] overflow-auto" dir={dir}>
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            Mental Profile Score
            <div className="text-base font-normal mt-1">{user.fullName}</div>
          </DialogTitle>
          <DialogDescription asChild>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Period:</span>
              <Popover open={datePickerOpen} onOpenChange={setDatePickerOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="h-7 text-xs font-normal">
                    {formatDateRange()}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={dateRange}
                    onSelect={setDateRange}
                    numberOfMonths={2}
                    defaultMonth={dateRange?.from}
                  />
                  <div className="border-t border-border p-2 flex justify-end">
                    <Button size="sm" variant="outline" onClick={() => setDatePickerOpen(false)}>
                      Close
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          <Accordion type="multiple" defaultValue={profileSections.map((s) => s.title)} className="w-full">
            {profileSections.map((section) => {
              const sectionEndScores = section.items.map((item) => profileData[item.key].end);
              const sectionAverage =
                Math.round((sectionEndScores.reduce((a, b) => a + b, 0) / sectionEndScores.length) * 10) / 10;

              return (
                <AccordionItem key={section.title} value={section.title}>
                  <AccordionTrigger className="text-sm font-medium">
                    {section.title}
                    <span className="ml-auto mr-2 text-xs text-muted-foreground">Avg: {sectionAverage}</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left text-xs font-medium text-muted-foreground py-2 px-2">Name</th>
                          <th className="text-right text-xs font-medium text-muted-foreground py-2 px-2 w-20">Score</th>
                        </tr>
                      </thead>
                      <tbody>
                        {section.items.map((item) => {
                          const data = profileData[item.key];
                          return (
                            <tr key={item.key} className="border-b border-border last:border-0">
                              <td className="text-sm py-2 px-2">{item.label}</td>
                              <td className="text-sm font-medium text-right py-2 px-2">
                                {data.end}
                                <ChangeIndicator change={data.change} />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </DialogContent>
    </Dialog>
  );
}

