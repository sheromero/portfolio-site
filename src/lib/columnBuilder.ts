import type { ColumnDef } from "@tanstack/react-table";
import "@tanstack/react-table";

export type FilterVariant = "select" | "multiselect" | "text";

export interface ExtendedColumnMeta {
  filterVariant?: FilterVariant;
  className?: string;
}

export type ExtendedColumnDef<TData> = ColumnDef<TData, any> & {
  meta?: ExtendedColumnMeta;
};

export function defineColumn<TData>(def: ExtendedColumnDef<TData>): ExtendedColumnDef<TData> {
  return def;
}

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends unknown, TValue> {
    filterVariant?: "select" | "multiselect" | "text";
    className?: string;
  }
}