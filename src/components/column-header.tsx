import { useState } from "react";
import { flexRender, type Header } from "@tanstack/react-table";
import { TableHead } from "./ui/table";
import type { Listing } from "@/lib/carSchema";
import type { WithID } from "@/types";

export function ColumnHeader({
  header,
  isLocked,
  onLockChange,
}: {
  header: Header<WithID<Listing>, unknown>;
  isLocked: boolean
  onLockChange: (isLocked: boolean) => unknown;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <TableHead
      onClick={header.column.getToggleSortingHandler()}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="select-none whitespace-nowrap px-6 py-3 first:pl-8 last:pr-8 text-left"
    >
      {flexRender(header.column.columnDef.header, header.getContext())}
      {{
        asc: " 🔼",
        desc: " 🔽",
      }[header.column.getIsSorted().toString()] ?? null}
      <span
        onClick={(e) => {
          e.stopPropagation();
          onLockChange(!isLocked);
        }}
      >
        {isHovered && !isLocked && ""}
        {isLocked && ""}
      </span>
    </TableHead>
  );
}
