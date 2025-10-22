import { Fragment, useEffect, useMemo, useState } from "react";
import { defineColumn } from "@/lib/columnBuilder";
import {
  saleTypeMap,
  priceTypeMap,
  transmissionMap,
  driveMap,
  fuelMap,
} from "@/filter-mapping";
import {
  flexRender,
  useReactTable,
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type ColumnDef,
  type Row,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";
import { ColumnHeader } from "./column-header";
import { Filter } from "@/Filter";
import { listingSchema, type Listing } from "@/lib/carSchema";
import type { WithID } from "@/types";

function setIncludesFilter(row: Row<WithID<Listing>>, columnId: string, filterValue: Set<unknown>): boolean {
  return filterValue.size === 0 || filterValue.has(row.getValue(columnId));
}

export default function TableComponent() {
  const msInDay = 24 * 60 * 60 * 1000;

  function formatPrice(price: number): string {
    return `$${price.toLocaleString()}`;
  }

  const [listings, setListings] = useState<WithID<Listing>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [plotHoveredId, setPlotHoveredId] = useState<number | null>(null);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 20,
  });

  useEffect(() => {
    async function loadListings() {
      try {
        const { default: jsonData } = await import("@/data/listings.json");
        
        /*
        const res = await fetch("https://kws76kgwjyh6srnu.public.blob.vercel-storage.com/listings.json", {
          cache: "force-cache"
        })
        const jsonData = await res.json();
        */

        const parsed = listingSchema.array().parse(jsonData);
        const withIDs = parsed.map((listing, i) => ({
          ...listing,
          id: i + 1,
        }));
        setListings(withIDs);
      } catch (error) {
        console.error("Failed to load listings:", error);
        setError("Failed to load listings");
      } finally {
        setLoading(false);
      }
    }

    loadListings();
  }, []);


  const columns = useMemo<ColumnDef<WithID<Listing>, any>[]>(
    () => [
      defineColumn<WithID<Listing>>({ accessorKey: "id" }),

      defineColumn<WithID<Listing>>({
        accessorFn: ({ saleType }) => saleTypeMap[saleType],
        header: "Sale Type",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "location",
        header: "Loc",
        cell: (info) => info.getValue(),
        meta: { filterVariant: "multiselect" },
      }),

      defineColumn<WithID<Listing>>({
        accessorFn: ({ date }) => Math.floor((Date.now() - date.getTime()) / msInDay),
        id: "ageDays",
        header: "Age",
        cell: (info) => info.getValue(),
        meta: { className: "text-right font-mono pr-3" },
      }),

      defineColumn<WithID<Listing>>({
        accessorFn: ({ priceType }) => priceTypeMap[priceType],
        header: "Price type",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "price",
        header: "Price",
        cell: (info) => formatPrice(info.getValue<number>()),
        meta: { className: "text-right font-mono pr-3" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "make",
        header: "Make",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "model",
        header: "Model",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "year",
        header: "Year",
        cell: (info) => info.getValue(),
        meta: { className: "text-right font-mono pr-3" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "odometer",
        header: "Odometer",
        cell: (info) => info.getValue<string>().toLocaleString(),
        meta: { className: "text-right font-mono pr-3" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "damage",
        header: "Damage",
        cell: (info) => (info.getValue<boolean>() ? "⚠️" : ""),
        meta: { className: "text-center font-mono" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "badge",
        header: "Badge",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "series",
        header: "Series",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "modelYear",
        header: "MY",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "body",
        header: "Body",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect" },
      }),

      defineColumn<WithID<Listing>>({
        accessorKey: "doors",
        header: "Doors",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect", className: "text-right font-mono pr-3" },
      }),

      defineColumn<WithID<Listing>>({
        accessorFn: ({ transmission }) => transmissionMap[transmission],
        header: "Trans",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect" },
      }),

      defineColumn<WithID<Listing>>({
        accessorFn: ({ drive }) => driveMap[drive!],
        header: "Drive",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect" },
      }),

      defineColumn<WithID<Listing>>({
        accessorFn: ({ fuel }) => fuelMap[fuel!],
        header: "Fuel",
        cell: (info) => info.getValue(),
        //meta: { filterVariant: "multiselect" },
      }),
    ],
    [msInDay]
  );

  const table = useReactTable({
    data: listings,
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(), //client-side filtering
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(), // client-side faceting
    getFacetedUniqueValues: getFacetedUniqueValues(), // generate unique values for select filter/autocomplete
    getFacetedMinMaxValues: getFacetedMinMaxValues(), // generate min/max values for range filter
    debugTable: false,
    debugHeaders: false,
    debugColumns: false,
  });

  if (loading) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        Loading listings...
      </div>
    );
  }

  if (error) {
    return <div className="p-6 text-center text-destructive">{error}</div>;
  }

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-border/50 bg-card/60 backdrop-blur-sm shadow-md">
      <Table className="w-full table-fixed text-sm text-foreground">
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <Fragment key={headerGroup.id}>
              <TableRow key={headerGroup.id} className="bg-muted/50">
                {headerGroup.headers.map((header) => (
                  <ColumnHeader
                    key={header.column.id}
                    header={header}
                    isLocked={false}
                    onLockChange={() => {}}
                  />
                ))}
              </TableRow>
              <TableRow key={`${headerGroup.id}-filter`}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={`${header.id}-filter`}>
                      {<Filter column={header.column} />}
                    </TableHead>
                  ))}
              </TableRow>
            </Fragment>
          ))}
        </TableHeader>

        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              className={`odd:bg-muted/30 hover:bg-muted/60 transition-colors ${
                plotHoveredId === row.index ? "bg-green-600/60" : ""
              }`}
              onMouseEnter={() => setPlotHoveredId(row.index)}
              onMouseLeave={() => setPlotHoveredId(null)}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell
                  key={cell.id}
                  className={`whitespace-nowrap px-6 py-3 first:pl-8 last:pr-8 border-t border-border/30`}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between px-6 py-4 border-t border-border/30 bg-card/40">
        <div className="text-sm text-muted-foreground">
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount().toLocaleString()}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
            className="px-2 py-1 rounded-md border border-border text-sm hover:bg-muted/50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ⏮ First
          </button>
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="px-2 py-1 rounded-md border border-border text-sm hover:bg-muted/50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ← Prev
          </button>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="px-2 py-1 rounded-md border border-border text-sm hover:bg-muted/50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next →
          </button>
          <button
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
            className="px-2 py-1 rounded-md border border-border text-sm hover:bg-muted/50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Last ⏭
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Rows per page:</span>
          <select
            className="bg-card border border-border rounded-md px-2 py-1 text-sm"
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
          >
            {[10, 20, 50, 100].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
