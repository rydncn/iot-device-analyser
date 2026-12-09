"use client";

import { ColumnDef } from "@tanstack/react-table";
import { buttonVariants } from "../components/ui/button.tsx";
import { UserData } from "../types.ts";

export const columns: ColumnDef<UserData>[] = [
  {
    header: "User ID",
    accessorKey: "user_id",
  },
  {
    header: "Vulnerabilities",
    accessorFn: (row) => {
      const vulnerabilityDetails = row.scans.flatMap(
        (item) => item.data[0].vulnerability_details || [],
      );
      const vulnersScanDetails = row.scans.flatMap(
        (item) => item.data[0].vulners_scan || [],
      );

      const combinedDetails = [...vulnerabilityDetails, ...vulnersScanDetails];

      // Deduplicate by converting the array to a Set and back to an array
      const uniqueDetails = [...new Set(combinedDetails)];

      return uniqueDetails.length;
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const rowDetails = row.original;

      // Adds link to go to specific user details
      return (
        <a
          href={`/users/${rowDetails.user_id}`}
          className={buttonVariants({ variant: "ghost" })}
        >
          View
        </a>
      );
    },
  },
];
