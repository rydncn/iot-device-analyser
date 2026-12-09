"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Button, buttonVariants } from "../components/ui/button.tsx";
import { ArrowUpDown } from "lucide-react";
import { UserData } from "../types.ts";

export const columns: ColumnDef<UserData>[] = [
  {
    header: "ID",
    accessorKey: "id",
  },
  {
    accessorKey: "timestamp",
    header: ({ column }) => {
      // Add sorting to timestamp
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Scan Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      return <div>{row.getValue("timestamp")}</div>;
    },
  },
  {
    header: "IP Address",
    accessorFn: (row) => row.data[0].ip,
  },
  {
    header: "Vulnerabilities",
    accessorFn: (row) => {
      const vulnerabilityDetails = row.data.map(
        (item) => item.vulnerability_details || [],
      );
      const vulnersScanDetails = row.data.map(
        (item) => item.vulners_scan || [],
      );

      const combinedDetails = vulnerabilityDetails.concat(vulnersScanDetails);

      // Deduplicate by converting the array to a Set and back to an array
      const uniqueDetails = [...new Set(combinedDetails.flat())];

      return uniqueDetails.length;
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const rowDetails = row.original;

      // Adds link to the specific scan details
      return (
        <a
          href={`/scans/${rowDetails.id}`}
          className={buttonVariants({ variant: "ghost" })}
        >
          View
        </a>
      );
    },
  },
];
