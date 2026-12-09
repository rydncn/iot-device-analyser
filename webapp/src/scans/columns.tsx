"use client";

import { ColumnDef } from "@tanstack/react-table";

import { Button, buttonVariants } from "../components/ui/button.tsx";
import { ArrowUpDown } from "lucide-react";
import { Scans } from "../types.ts";

export const columns: ColumnDef<Scans>[] = [
  {
    header: "ID",
    accessorKey: "id",
  },
  {
    accessorKey: "timestamp",
    header: ({ column }) => {
      // Add sorting on timestamp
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
    cell: ({ row }) => <div>{row.getValue("timestamp")}</div>,
  },
  {
    header: "User ID",
    accessorKey: "user_id",
  },
  {
    header: "IP Address",
    accessorFn: (row) => row.data[0].ip,
  },
  {
    header: "MAC Address",
    accessorFn: (row) => row.data[0].main.mac,
  },
  {
    header: "OS",
    accessorFn: (row) => row.data[0].main.os,
  },
  {
    header: "State",
    accessorFn: (row) => row.data[0].main.state,
  },
  {
    header: "Vendor",
    accessorFn: (row) => row.data[0].main.vendor,
  },
  {
    header: "OS Family",
    accessorFn: (row) => row.data[0].main.os_family,
  },
  {
    header: "OS Name",
    cell: ({ row }) => {
      const rowDetails = row.original.data[0];

      // Loop through OS Name data
      if (rowDetails.os_name) {
        return (
          <>
            {rowDetails.os_name.map((item, index) => (
              <div key={index}>
                <p>{item.osname}</p>
                <p>{item.accuracy}</p>
              </div>
            ))}
          </>
        );
      }
    },
  },
  {
    header: "Port Service",
    cell: ({ row }) => {
      const rowDetails = row.original.data[0];

      // Check if Port Service data exists and loop through it
      if (rowDetails.port_service) {
        return (
          <>
            {Object.entries(rowDetails.port_service).map(([key, value]) => (
              <div key={key}>
                <p>{key}</p>
                <p>{value}</p>
              </div>
            ))}
          </>
        );
      }
    },
  },
  {
    header: "Scan Initiated",
    accessorFn: (row) => row.data[0].scan_initiated,
  },
  {
    id: "actions",
    header: "Details",
    enableHiding: false,
    cell: ({ row }) => {
      const rowDetails = row.original;

      // Adds link to go to specific user details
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
