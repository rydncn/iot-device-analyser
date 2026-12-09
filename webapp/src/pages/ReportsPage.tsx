import "../../app/globals.css";
import { Button } from "../components/ui/button.tsx";
import { DatePicker } from "../components/ui/date-picker.tsx";
import { ErrorMessage } from "../components/error-message.tsx";
import { Loading } from "../components/loading.tsx";
import { useState } from "react";
import { format } from "date-fns";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { SuccessMessage } from "../components/success-message.tsx";

// Shape of /generate-report: the scans in the date range
type ReportVulnerabilities = Record<string, { cvss_score: string }>;
type ReportData = {
  scans: {
    data?: { vulners_scan?: { vulnerabilities?: ReportVulnerabilities }[] }[];
  }[];
};

// Flask API URL stored as an env variable
const apiUrl = import.meta.env.VITE_API_URL;

export const ReportsPage = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [startDate, setStartDate] = useState<string | undefined>(undefined);
  const [endDate, setEndDate] = useState<string | undefined>(undefined);
  const [success, setSuccess] = useState<string>();

  const handleGenerateReport = async () => {
    setIsLoading(true);

    try {
      const response = await fetch(
        `${apiUrl}/generate-report?start_date=${startDate}&end_date=${endDate}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const result = await response.json();

      handlePDF(startDate as string, endDate as string, result as ReportData);
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartDateChange = (selectedDate: Date) => {
    setStartDate(format(selectedDate, "yyyy-MM-dd"));
  };

  const handleEndDateChange = (selectedDate: Date) => {
    setEndDate(format(selectedDate, "yyyy-MM-dd"));
  };

  const handlePDF = (startDate: string, endDate: string, data: ReportData) => {
    // Create a new jsPDF instance
    const pdfDoc = new jsPDF("l", "mm", [297, 210]);

    // Add title to the PDF
    pdfDoc.text(
      `IoT Device Analyser vulnerability report from ${startDate} to ${endDate}`,
      20,
      20,
    );

    // Count vulnerabilities for providing in the report
    let vulnerabilitiesCount = 0;

    data.scans.forEach((item) => {
      if (item.data && Array.isArray(item.data)) {
        item.data.forEach((dataItem) => {
          if (dataItem.vulners_scan && Array.isArray(dataItem.vulners_scan)) {
            dataItem.vulners_scan.forEach((vulnersScanItem) => {
              if (
                vulnersScanItem.vulnerabilities &&
                typeof vulnersScanItem.vulnerabilities === "object"
              ) {
                const keys = Object.keys(vulnersScanItem.vulnerabilities);
                vulnerabilitiesCount += keys.length;
              }
            });
          }
        });
      }
    });

    // Create a Set to store unique vulnerabilities with key and cvss_score
    const uniqueVulnerabilities = new Set<{
      key: string;
      cvss_score: string;
    }>();

    data.scans.forEach((item) => {
      if (item.data && Array.isArray(item.data)) {
        item.data.forEach((dataItem) => {
          if (dataItem.vulners_scan && Array.isArray(dataItem.vulners_scan)) {
            dataItem.vulners_scan.forEach((vulnersScanItem) => {
              if (
                vulnersScanItem.vulnerabilities &&
                typeof vulnersScanItem.vulnerabilities === "object"
              ) {
                const vulnerabilities = vulnersScanItem.vulnerabilities;
                const keys = Object.keys(vulnerabilities);

                // Add the keys and cvss_score to the Set for deduplication
                keys.forEach((key) => {
                  const cvss_score = vulnerabilities[key].cvss_score;
                  uniqueVulnerabilities.add({ key, cvss_score });
                });
              }
            });
          }
        });
      }
    });

    // Convert the Set back to an array if needed
    const uniqueVulnerabilitiesArray = Array.from(uniqueVulnerabilities);

    autoTable(pdfDoc, {
      head: [["No. of Scans", "No. of Vulnerabilities"]],
      body: [[data.scans.length, vulnerabilitiesCount]],
      startY: 25,
    });

    const sortedVulnerabilities = uniqueVulnerabilitiesArray.sort(
      (a, b) => parseFloat(b.cvss_score) - parseFloat(a.cvss_score),
    );

    autoTable(pdfDoc, {
      head: [["CVE ID", "CVSS Score"]],
      body: sortedVulnerabilities.map((vulnerability) => [
        vulnerability.key,
        vulnerability.cvss_score,
      ]),
      startY: 50,
    });

    // Save or display the PDF
    pdfDoc.save(`vulnerability-report-${startDate}-${endDate}.pdf`);

    setSuccess(
      "Your report has been successfully downloaded. Please check your downloads.",
    );
  };

  if (error) return <ErrorMessage message={error} />;
  if (isLoading) return <Loading />;

  return (
    <div className="container my-12">
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-bold text-2xl">Reporting</h1>
        <div className="flex items-end">
          <div className="flex flex-col">
            <label className="mb-1 text-sm">From</label>
            <DatePicker onDateChange={handleStartDateChange} />
          </div>
          <div className="flex flex-col mx-4">
            <label className="mb-1 text-sm">To</label>
            <DatePicker onDateChange={handleEndDateChange} />
          </div>
          <Button
            variant="outline"
            onClick={handleGenerateReport}
            disabled={startDate === undefined || endDate === undefined}
          >
            Generate Report
          </Button>
        </div>
      </div>
      {success && <SuccessMessage message={success} />}
    </div>
  );
};
