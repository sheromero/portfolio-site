import { useMemo, useState } from "react";
import type { Column } from "@tanstack/react-table";
import {
  MultiSelector,
  MultiSelectorTrigger,
  MultiSelectorInput,
  MultiSelectorContent,
  MultiSelectorList,
  MultiSelectorItem,
} from "@/components/extension/multi-select";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { type Listing } from "@/lib/carSchema";
import type { WithID } from "@/types";

export function Filter({ column }: { column: Column<WithID<Listing>, unknown> }) {
  const filterVariant = column.columnDef.meta?.filterVariant;

  const sortedUniqueValues = useMemo(
    () =>
      filterVariant !== "select" && filterVariant !== "multiselect"
        ? []
        : Array.from(column.getFacetedUniqueValues().keys()).sort(),
    [column.id, filterVariant],
  );

  if (filterVariant === "select") {
  return (
    <SearchSelect
      values={sortedUniqueValues}
      placeholder=""
      value={column.getFilterValue() as string}
      onValueChange={(value: unknown) => column.setFilterValue(value)}
    />
  );
} else if (filterVariant === "multiselect") {
  const currentValues = Array.from(
    (column.getFilterValue() as Set<string>) ?? new Set()
  );

  return (
    <SearchMultiSelect
      options={sortedUniqueValues}
      placeholder=""
      values={currentValues}
      onValuesChange={(values) => column.setFilterValue(new Set(values))}
    />
  );
}
  return null;
}

export function SearchSelect<V extends string | number | null>({
  values,
  placeholder = "",
  value,
  onValueChange,
}: {
  values: V[];
  placeholder: string;
  value: V | void;
  onValueChange: (value: V | void) => unknown;
}) {
  const [open, setOpen] = useState(false);

  const stringToValue = Object.fromEntries(values.map((value) => [value?.toString() ?? "", value]));

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" role="combobox" aria-expanded={open} className="justify-between">
            {value === undefined ? placeholder : value || "[null]"}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0">
          <Command>
            <CommandInput placeholder={placeholder} />
            <CommandList>
              <CommandEmpty>None found</CommandEmpty>
              <CommandGroup>
                {values.sort((a, b) => {
                    if (a === value && b !== value) {
                        return -1;
                    } else if (a !== value && b === value) {
                        return 1;
                    } else {
                        return 0;
                    }
                }).map((itemValue) => (
                  <CommandItem
                    key={itemValue}
                    value={itemValue?.toString()}
                    onSelect={(currentValue) => {
                      const newValue = currentValue === value ? undefined : stringToValue[currentValue];
                      onValueChange(newValue);
                      setOpen(false);
                    }}
                  >
                    <Check className={cn("mr-2 h-4 w-4", itemValue === value ? "opacity-100" : "opacity-0")} />
                    {itemValue}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export function SearchMultiSelect({
  options,
  placeholder = "",
  values,
  onValuesChange,
}: {
  options: string[];
  placeholder: string;
  values: string[];
  onValuesChange: (values: string[]) => unknown;
}) {
  const formattedOptions = options.map((o) => ({
    label: o ?? "[null]",
    value: o ?? "",
  }));

  const selectedValues = values.map((v) => ({
    label: v ?? "[null]",
    value: v ?? "",
  }));

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <MultiSelector
        values={selectedValues}
        onValuesChange={(next) => onValuesChange(next.map((v) => v.value))}
        loop={false}
      >
        <MultiSelectorTrigger>
          <MultiSelectorInput placeholder={placeholder} />
        </MultiSelectorTrigger>
        <MultiSelectorContent>
          <MultiSelectorList>
            {formattedOptions.map((opt) => (
              <MultiSelectorItem key={opt.value} value={opt.value} label={opt.label}>
                {opt.label}
              </MultiSelectorItem>
            ))}
          </MultiSelectorList>
        </MultiSelectorContent>
      </MultiSelector>
    </div>
  );
}

