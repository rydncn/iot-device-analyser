// Shape of /generate-report: the scans in the date range
export type ReportVulnerabilities = Record<string, { cvss_score: string }>;
export type ReportData = {
  scans: {
    data?: { vulners_scan?: { vulnerabilities?: ReportVulnerabilities }[] }[];
  }[];
};

// Each CVE found across the scans, once, in the order first seen
export const uniqueVulnerabilities = (data: ReportData) => {
  const found = new Map<string, string>();
  data.scans.forEach((item) =>
    item.data?.forEach((dataItem) =>
      dataItem.vulners_scan?.forEach(({ vulnerabilities }) => {
        if (vulnerabilities && typeof vulnerabilities === "object") {
          Object.keys(vulnerabilities).forEach((key) => {
            if (!found.has(key))
              found.set(key, vulnerabilities[key].cvss_score);
          });
        }
      }),
    ),
  );
  return Array.from(found, ([key, cvss_score]) => ({ key, cvss_score }));
};
