"use client";

import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterPanelProps {
  translations: {
    searchGroups: string;
    allStatuses: string;
    active: string;
    inactive: string;
    warning: string;
    sortBy: string;
    name: string;
    activity: string;
    members: string;
    filters: string;
  };
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
}

export function FilterPanel({
  translations,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  sortBy,
  onSortChange,
}: FilterPanelProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={translations.searchGroups}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Status Filter */}
        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="w-full md:w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder={translations.allStatuses} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{translations.allStatuses}</SelectItem>
            <SelectItem value="active">{translations.active}</SelectItem>
            <SelectItem value="inactive">{translations.inactive}</SelectItem>
            <SelectItem value="warning">{translations.warning}</SelectItem>
          </SelectContent>
        </Select>

        {/* Sort */}
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            <SelectValue placeholder={translations.sortBy} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">{translations.name}</SelectItem>
            <SelectItem value="activity">{translations.activity}</SelectItem>
            <SelectItem value="members">{translations.members}</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
