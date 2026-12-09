"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Vulnerability } from "../types.ts";

export const columns: ColumnDef<Vulnerability>[] = [
  {
    header: "Host",
    accessorKey: "host",
  },
  {
    header: "Port",
    accessorKey: "port",
  },
  {
    header: "User ID",
    accessorKey: "username",
  },
  {
    header: "Vulnerabilities",
    accessorKey: "vulnerabilities",
    accessorFn: (row) => {
      // Checks for amount of vulnerabilities found
      return Object.keys(row.vulnerabilities).length;
    },
  },
];
