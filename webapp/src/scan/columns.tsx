"use client";

import { ColumnDef } from "@tanstack/react-table";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { buttonVariants } from "../components/ui/button.tsx";
import { Scan } from "../types.ts";

export const columns: ColumnDef<Scan>[] = [
  {
    header: "IP Address",
    accessorKey: "ip",
  },
  {
    header: "MAC Address",
    accessorKey: "main.mac",
  },
  {
    header: "OS",
    accessorKey: "main.os",
  },
  {
    header: "State",
    accessorKey: "main.state",
  },
  {
    header: "Vendor",
    accessorKey: "main.vendor",
  },
  {
    header: "OS Family",
    accessorKey: "os_family",
  },
  {
    header: "OS Name",
    cell: ({ row }) => {
      const rowDetails = row.original;

      // Loop through OS Name data
      return (
        <>
          {rowDetails.os_name &&
            rowDetails.os_name.map((item, index) => (
              <div key={index}>
                <p>{item.osname}</p>
                <p>{item.accuracy}</p>
              </div>
            ))}
        </>
      );
    },
  },
  {
    header: "Port Service",
    cell: ({ row }) => {
      const rowDetails = row.original;

      // Loop through Port Service data
      return (
        <>
          {rowDetails.port_service &&
            Object.entries(rowDetails.port_service).map(([key, value]) => (
              <div key={key}>
                <p>{key}</p>
                <p>{value}</p>
              </div>
            ))}
        </>
      );
    },
  },
  {
    header: "Scan Initiated",
    accessorKey: "scan_initiated",
  },
  {
    header: "Vulnerabilities?",
    cell: ({ row }) => {
      const rowDetails = row.original;

      // Check to see if vulnerabilities exist
      const hasVulnerabilities =
        (rowDetails.vulners_scan &&
          rowDetails.vulners_scan.some(
            (item) =>
              item.vulnerabilities &&
              Object.entries(item.vulnerabilities).length > 0,
          )) ||
        (rowDetails.vulnerability_details &&
          rowDetails.vulnerability_details.some(
            (item) =>
              item.vulnerabilities &&
              Object.entries(item.vulnerabilities).length > 0,
          ));

      // Loop through vulners_scan and vulnerability_details
      if (hasVulnerabilities) {
        return (
          <Dialog>
            <DialogTrigger className={buttonVariants({ variant: "ghost" })}>
              View
            </DialogTrigger>
            <DialogContent className="overflow-y-scroll max-h-[90vh]">
              <DialogHeader>
                <DialogTitle data-testid="vulnerabilities-modal-title">
                  Vulnerabilities
                </DialogTitle>
              </DialogHeader>
              {rowDetails.vulners_scan?.map((item, index) => (
                <div key={index}>
                  <p>
                    <span className="font-bold">Host:</span> {item.host}
                  </p>
                  <p className="mb-4">
                    <span className="font-bold">Port:</span> {item.port}
                  </p>
                  {item.vulnerabilities &&
                    Object.entries(item.vulnerabilities).length > 0 && (
                      <div>
                        {Object.entries(item.vulnerabilities).map(
                          ([key, value]) => (
                            <div key={key} className="mb-4 pb-4 border-b">
                              <h2 className="font-bold text-md">{key}</h2>
                              <p className="mb-2">
                                CVSS Score: {value.cvss_score}
                              </p>
                              <a
                                href={value.cve_link}
                                target="_blank"
                                rel="noreferrer"
                              >
                                More information on Vulners.com
                              </a>
                            </div>
                          ),
                        )}
                      </div>
                    )}
                </div>
              ))}
              {rowDetails.vulnerability_details.map((item, index) => (
                <div key={index}>
                  <p>
                    <span className="font-bold">Host:</span> {item.host}
                  </p>
                  <p className="mb-4">
                    <span className="font-bold">Port:</span> {item.port}
                  </p>
                  {Object.entries(item.vulnerabilities).map(([key, value]) => (
                    <div key={key}>
                      <p className="font-bold mb-2">{value.exploit_status}</p>
                      <p>{value.description}</p>
                    </div>
                  ))}
                </div>
              ))}
            </DialogContent>
          </Dialog>
        );
      } else {
        return "None found";
      }
    },
  },
];
