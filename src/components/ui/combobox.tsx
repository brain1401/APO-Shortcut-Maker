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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export interface ComboboxOption<TValue extends string = string> {
  value: TValue;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface ComboboxProps<TValue extends string = string> {
  options: ComboboxOption<TValue>[];
  value?: TValue;
  onValueChange?: (value: TValue) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  className?: string;
}

export function Combobox<TValue extends string = string>({
  options,
  value,
  onValueChange,
  placeholder = "Select option...",
  searchPlaceholder = "Search...",
  emptyText = "No option found.",
  className,
}: ComboboxProps<TValue>) {
  const [open, setOpen] = React.useState(false);

  const selectedOption = options.find((option) => option.value === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn("w-[200px] justify-between", className)}
        >
          {selectedOption ? (
            <span className="flex items-center truncate">
              {selectedOption.icon && (
                <selectedOption.icon className="mr-2 h-4 w-4 opacity-50" />
              )}
              {selectedOption.label}
            </span>
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder={searchPlaceholder} className="h-9" />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={(currentValue) => {
                    // CommandItem은 기본적으로 소문자 값을 반환하므로 필요 시 처리 필요.
                    // 여기서는 options 맵의 값을 사용하므로 일치해야 함.
                    // 단, cmdk가 값을 정규화할 수 있음.
                    // 반환된 값으로 옵션을 찾거나 인덱스/키를 신뢰할 경우 option.value를 직접 사용하는 것이 더 안전함.
                    // onSelect에 전달된 currentValue는 CommandItem의 value prop임.
                    onValueChange?.(
                      (currentValue === value ? "" : currentValue) as TValue,
                    );
                    setOpen(false);
                  }}
                >
                  {option.icon && (
                    <option.icon className="mr-2 h-4 w-4 opacity-50" />
                  )}
                  {option.label}
                  <Check
                    className={cn(
                      "ml-auto h-4 w-4",
                      value === option.value ? "opacity-100" : "opacity-0",
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
