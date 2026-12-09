import { describe, expect, test } from "vitest";
import { uniqueVulnerabilities } from "../../util/report.ts";

describe("uniqueVulnerabilities", () => {
  test("lists each CVE once, however many devices have it", () => {
    const scan = {
      data: [
        {
          vulners_scan: [
            {
              vulnerabilities: {
                "CVE-2020-25681": { cvss_score: "8.3" },
                "CVE-2021-3448": { cvss_score: "4.0" },
              },
            },
          ],
        },
      ],
    };

    expect(uniqueVulnerabilities({ scans: [scan, scan] })).toEqual([
      { key: "CVE-2020-25681", cvss_score: "8.3" },
      { key: "CVE-2021-3448", cvss_score: "4.0" },
    ]);
  });

  test("copes with scans that have no vulnerability data", () => {
    expect(uniqueVulnerabilities({ scans: [{}, { data: [{}] }] })).toEqual([]);
  });
});
