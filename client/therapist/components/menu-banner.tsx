"use client";

import { useState } from "react";
import { type Locale, translations } from "@/lib/translations";
import {
  User,
  MessageSquare,
  BookOpen,
  Radio,
  Bot,
  Users,
  FileText,
  LayoutDashboard,
  Mail,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Settings,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface SubMenuItem {
  key: string;
  translationKey: keyof typeof translations.en;
  icon: LucideIcon;
}

interface MenuItemConfig {
  key: keyof typeof translations.en;
  icon: LucideIcon;
  subItems?: SubMenuItem[];
}

const menuItems: MenuItemConfig[] = [
  { key: "myProfile", icon: User },
  { 
    key: "chatRouters", 
    icon: MessageSquare,
    subItems: [
      { key: "chatRoutersAdmin", translationKey: "chatRoutersAdmin", icon: Settings },
      { key: "chatRouterBuilder", translationKey: "chatRouterBuilder", icon: Wrench },
    ]
  },
  { key: "rulesTab", icon: BookOpen },
  { key: "signalsTab", icon: Radio },
  { key: "aiControl", icon: Bot },
  { key: "groupManagement", icon: Users },
  { key: "groupContent", icon: FileText },
  { key: "groupDashboard", icon: LayoutDashboard },
  { key: "contactUs", icon: Mail },
  { key: "help", icon: HelpCircle },
];

interface MenuBannerProps {
  locale: Locale;
  activeItem: string | null;
  onItemClick: (key: string) => void;
  isRtl: boolean;
}

export function MenuBanner({
  locale,
  activeItem,
  onItemClick,
  isRtl,
}: MenuBannerProps) {
  const t = translations[locale];
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  const handleMenuClick = (item: MenuItemConfig) => {
    if (item.subItems) {
      setExpandedMenu(expandedMenu === item.key ? null : item.key);
    } else {
      setExpandedMenu(null);
      onItemClick(item.key);
    }
  };

  const handleSubItemClick = (subItemKey: string) => {
    setExpandedMenu(null);
    onItemClick(subItemKey);
  };

  // Check if any sub-item is active
  const isSubItemActive = (item: MenuItemConfig) => {
    if (!item.subItems) return false;
    return item.subItems.some(sub => sub.key === activeItem);
  };

  return (
    <nav
      aria-label="Main menu"
      className="w-full bg-card border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex flex-wrap gap-2 items-center justify-center">
          {/* Back button */}
          <button
            onClick={() => onItemClick("back")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
              activeItem === "back"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-card-foreground border-border hover:bg-secondary hover:border-primary/30"
            }`}
          >
            <BackIcon className="h-4 w-4" />
            <span>{t.back}</span>
          </button>

          {/* Separator */}
          <div className="w-px h-8 bg-border mx-1 hidden sm:block" />

          {/* Menu items */}
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.key || isSubItemActive(item);
            const isExpanded = expandedMenu === item.key;
            const hasSubItems = !!item.subItems;

            return (
              <div key={item.key} className="relative">
                <button
                  onClick={() => handleMenuClick(item)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-card-foreground border-border hover:bg-secondary hover:border-primary/30"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{t[item.key]}</span>
                  {hasSubItems && (
                    isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                  )}
                </button>

                {/* Submenu dropdown */}
                {hasSubItems && isExpanded && (
                  <div className="absolute top-full left-0 mt-1 z-50 min-w-[200px] bg-card border border-border rounded-lg shadow-lg py-1">
                    {item.subItems!.map((subItem) => {
                      const SubIcon = subItem.icon;
                      const isSubActive = activeItem === subItem.key;
                      return (
                        <button
                          key={subItem.key}
                          onClick={() => handleSubItemClick(subItem.key)}
                          className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                            isSubActive
                              ? "bg-primary text-primary-foreground"
                              : "text-card-foreground hover:bg-secondary"
                          }`}
                        >
                          <SubIcon className="h-4 w-4" />
                          <span>{t[subItem.translationKey]}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
