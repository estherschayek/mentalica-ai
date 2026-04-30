"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { PhoneCountry } from "@/lib/phone-e164";
import { PHONE_COUNTRIES } from "@/lib/phone-e164";

type Props = {
  value: PhoneCountry | null;
  onChange: (c: PhoneCountry) => void;
  disabled?: boolean;
  placeholder: string;
  searchPlaceholder: string;
  emptyText: string;
  className?: string;
};

export function PhoneCountrySelect({
  value,
  onChange,
  disabled,
  placeholder,
  searchPlaceholder,
  emptyText,
  className,
}: Props) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn("w-full justify-between font-normal h-12 px-3", className)}
        >
          <span className="truncate text-left">
            {value ? (
              <>
                <span className="font-medium">+{value.dial}</span>
                <span className="text-muted-foreground ms-2">{value.name}</span>
              </>
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
          </span>
          <ChevronsUpDown className="ms-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] min-w-[280px] p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup className="max-h-[280px] overflow-auto">
              {PHONE_COUNTRIES.map((c) => (
                <CommandItem
                  key={`${c.iso2}-${c.dial}-${c.name}`}
                  value={`${c.name} +${c.dial} ${c.iso2}`}
                  onSelect={() => {
                    onChange(c);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "h-4 w-4 shrink-0",
                      value?.iso2 === c.iso2 &&
                        value?.dial === c.dial &&
                        value?.name === c.name
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                  />
                  <span className="font-medium tabular-nums">+{c.dial}</span>
                  <span className="truncate">{c.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
