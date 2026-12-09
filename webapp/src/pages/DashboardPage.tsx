import { VulnerabilitiesPage } from "./VulnerabilitiesPage.tsx";
import { UsersPage } from "./UsersPage.tsx";
import "../../app/globals.css";
import { Button } from "../components/ui/button.tsx";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { useRef, useState } from "react";
import { ScansPage } from "./ScansPage.tsx";
import { fetchApi } from "../util/fetchApi.ts";

export const DashboardPage = () => {
  const [agents, setAgents] = useState<number>(0);
  const [scanStatus, setScanStatus] = useState<boolean>(false);
  // The timer that re-checks a running scan, so it can be stopped
  const scanStatusInterval = useRef<ReturnType<typeof setInterval>>();

  // Check status of scan
  // This tells the UI how many agents are connected
  const checkScanStatus = () => {
    fetchApi("/c/console/scan-status")
      .then((data) => {
        // Set number of agents and the status of the scan
        setAgents(data.connected_agents);

        if (data.connected_agents > 0) {
          // Set status that a scan has been run
          setScanStatus(true);
        }

        // If number of agents hits 0, end the scan check
        if (data.connected_agents === 0) {
          clearInterval(scanStatusInterval.current);
        }
      })
      .catch((error: Error) => {
        console.error("Error checking scan status: ", error);
      });
  };

  // Runs scan status check every minute until it is completed
  const startPolling = () => {
    clearInterval(scanStatusInterval.current);
    scanStatusInterval.current = setInterval(checkScanStatus, 60000);
  };

  const handleRunScan = () => {
    // Set agents to 0 when a scan is run
    setAgents(0);
    fetchApi("/c/console/doscan")
      .then(() => {
        // Check the initial status
        checkScanStatus();
        // Begin interval of checking scan status every minute
        startPolling();
      })
      .catch((error: Error) => {
        console.error("Error initiating scan: ", error);
      });
  };

  return (
    <div className="container my-12">
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-bold text-2xl">Overview</h1>
        <Button variant="outline" onClick={handleRunScan} disabled={agents > 0}>
          {agents > 0 ? "Scanning..." : "Run scan"}
        </Button>
      </div>
      {agents > 0 && scanStatus ? (
        <div className="mb-4">
          Connected to {agents} agent{agents === 1 ? "" : "s"}.{" "}
          <span className="scanning">
            Scan{agents === 1 ? "" : "s"} in progress
          </span>
        </div>
      ) : agents === 0 && scanStatus ? (
        <div className="mb-4">Scanning completed.</div>
      ) : null}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Users</CardTitle>
            <CardDescription>
              All the users that have been stored in the system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UsersPage card={true} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Vulnerabilities</CardTitle>
            <CardDescription>
              All of the vulnerabilities that have been stored in the system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <VulnerabilitiesPage card={true} />
          </CardContent>
        </Card>
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Scans</CardTitle>
            <CardDescription>
              All of the scans that have been stored in the system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScansPage card={true} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
