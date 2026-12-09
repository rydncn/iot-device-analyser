import {
  expect,
  describe,
  test,
  vi,
  beforeAll,
  afterEach,
  afterAll,
} from "vitest";
import { render, waitFor } from "@testing-library/react";
import type { RenderResult } from "@testing-library/react";
import { UserPage } from "../../pages/UserPage.tsx";
import { setupServer } from "msw/node";
import { rest } from "msw";
import { MemoryRouter, Route, Routes } from "react-router-dom";

const apiUrl = import.meta.env.VITE_API_URL;

export const handlers = [
  rest.get(`${apiUrl}/users/:user_id`, (_req, res, ctx) => {
    // Mock response from API
    const mockResponse = {
      users: [
        {
          id: 1,
          user_id: "00000000-0000-4000-8000-000000000001",
          timestamp: "2023-09-26 13:09:39.601823",
          data: [
            {
              username: "00000000-0000-4000-8000-000000000001",
              scan_initiated: "Tue, 26 Sep 2023 11:59:04 GMT",
              ip: "192.168.50.1",
              main: {
                host: "192.168.50.1",
                state: "up",
                os: "OS detection not available",
                mac: "02:00:5E:10:00:01",
                vendor: "Example Router Co",
              },
              port_service: {},
              protocols: [],
              os_family: [],
              os_name: [],
              vulners_scan: [
                {
                  host: "192.168.50.1",
                  port: 53,
                  vulnerabilities: {
                    "CVE-2020-25682": {
                      cvss_score: "8.3",
                      cve_link: "https://vulners.com/cve/CVE-2020-25682",
                    },
                    "CVE-2020-25681": {
                      cvss_score: "8.3",
                      cve_link: "https://vulners.com/cve/CVE-2020-25681",
                    },
                    "CVE-2020-25687": {
                      cvss_score: "7.1",
                      cve_link: "https://vulners.com/cve/CVE-2020-25687",
                    },
                    "CVE-2020-25683": {
                      cvss_score: "7.1",
                      cve_link: "https://vulners.com/cve/CVE-2020-25683",
                    },
                    "PRION:CVE-2023-28450": {
                      cvss_score: "5.0",
                      cve_link:
                        "https://vulners.com/prion/PRION:CVE-2023-28450",
                    },
                    "PRION:CVE-2022-0934": {
                      cvss_score: "5.0",
                      cve_link: "https://vulners.com/prion/PRION:CVE-2022-0934",
                    },
                    "CVE-2023-28450": {
                      cvss_score: "5.0",
                      cve_link: "https://vulners.com/cve/CVE-2023-28450",
                    },
                    "CVE-2022-0934": {
                      cvss_score: "5.0",
                      cve_link: "https://vulners.com/cve/CVE-2022-0934",
                    },
                    "79068BEF-A572-5A8A-88D0-177524BDAAFE": {
                      cvss_score: "5.0",
                      cve_link:
                        "https://vulners.com/githubexploit/79068BEF-A572-5A8A-88D0-177524BDAAFE",
                    },
                    "PRION:CVE-2021-3448": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/prion/PRION:CVE-2021-3448",
                    },
                    "OSV:CVE-2020-25685": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/osv/OSV:CVE-2020-25685",
                    },
                    "CVE-2021-3448": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/cve/CVE-2021-3448",
                    },
                    "CVE-2020-25686": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/cve/CVE-2020-25686",
                    },
                    "CVE-2020-25685": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/cve/CVE-2020-25685",
                    },
                    "CVE-2020-25684": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/cve/CVE-2020-25684",
                    },
                    "CVE-2019-14834": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/cve/CVE-2019-14834",
                    },
                    "CBF3EF2D-3A5B-5110-A374-4A5ADE9AC91A": {
                      cvss_score: "4.3",
                      cve_link:
                        "https://vulners.com/githubexploit/CBF3EF2D-3A5B-5110-A374-4A5ADE9AC91A",
                    },
                  },
                },
              ],
              vulnerability_details: [
                {
                  host: "192.168.50.1",
                  port: 80,
                  vulnerabilities: [
                    {
                      description:
                        "\n  VULNERABLE:\n  Authentication bypass by HTTP verb tampering\n    State: VULNERABLE (Exploitable)\n      This web server contains password protected resources vulnerable to authentication bypass\n      vulnerabilities via HTTP verb tampering. This is often found in web servers that only limit access to the\n       common HTTP methods and in misconfigured .htaccess files.\n             \n    Extra information:\n      \n  URIs suspected to be vulnerable to HTTP verb tampering:\n    /router_logs.html [HEAD]\n    /router_eth_setup.html [HEAD]\n    /router_wireless_password.html [HEAD]\n    /router_rebootCPE.html [HEAD]\n    /router_wireless_settings.html [HEAD]\n    /router_block_sites.html [HEAD]\n    /router_set_password.html [HEAD]\n    /router_support.html [HEAD]\n    /router_rebootinfo.cgi [HEAD]\n    /router_wireless_network_name.html [HEAD]\n    /router_wan_setup.html [HEAD]\n    /router_wireless_channel.html [HEAD]\n    /router_license.html [HEAD]\n  \n    References:\n      https://www.owasp.org/index.php/Testing_for_HTTP_Methods_and_XST_%28OWASP-CM-008%29\n      http://capec.mitre.org/data/definitions/274.html\n      http://www.mkit.com.ar/labs/htexploit/\n      http://www.imperva.com/resources/glossary/http_verb_tampering.html\n",
                      exploit_status: "VULNERABLE (Exploitable)",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 2,
          user_id: "00000000-0000-4000-8000-000000000001",
          timestamp: "2023-09-26 13:09:39.601823",
          data: [
            {
              username: "00000000-0000-4000-8000-000000000001",
              scan_initiated: "Tue, 26 Sep 2023 11:59:04 GMT",
              ip: "192.168.50.1",
              main: {
                host: "192.168.50.1",
                state: "up",
                os: "OS detection not available",
                mac: "02:00:5E:10:00:01",
                vendor: "Example Router Co",
              },
              port_service: {},
              protocols: [],
              os_family: [],
              os_name: [],
              vulners_scan: [
                {
                  host: "192.168.50.1",
                  port: 53,
                  vulnerabilities: {
                    "CVE-2020-25682": {
                      cvss_score: "8.3",
                      cve_link: "https://vulners.com/cve/CVE-2020-25682",
                    },
                    "CVE-2020-25681": {
                      cvss_score: "8.3",
                      cve_link: "https://vulners.com/cve/CVE-2020-25681",
                    },
                    "CVE-2020-25687": {
                      cvss_score: "7.1",
                      cve_link: "https://vulners.com/cve/CVE-2020-25687",
                    },
                    "CVE-2020-25683": {
                      cvss_score: "7.1",
                      cve_link: "https://vulners.com/cve/CVE-2020-25683",
                    },
                    "PRION:CVE-2023-28450": {
                      cvss_score: "5.0",
                      cve_link:
                        "https://vulners.com/prion/PRION:CVE-2023-28450",
                    },
                    "PRION:CVE-2022-0934": {
                      cvss_score: "5.0",
                      cve_link: "https://vulners.com/prion/PRION:CVE-2022-0934",
                    },
                    "CVE-2023-28450": {
                      cvss_score: "5.0",
                      cve_link: "https://vulners.com/cve/CVE-2023-28450",
                    },
                    "CVE-2022-0934": {
                      cvss_score: "5.0",
                      cve_link: "https://vulners.com/cve/CVE-2022-0934",
                    },
                    "79068BEF-A572-5A8A-88D0-177524BDAAFE": {
                      cvss_score: "5.0",
                      cve_link:
                        "https://vulners.com/githubexploit/79068BEF-A572-5A8A-88D0-177524BDAAFE",
                    },
                    "PRION:CVE-2021-3448": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/prion/PRION:CVE-2021-3448",
                    },
                    "OSV:CVE-2020-25685": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/osv/OSV:CVE-2020-25685",
                    },
                    "CVE-2021-3448": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/cve/CVE-2021-3448",
                    },
                    "CVE-2020-25686": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/cve/CVE-2020-25686",
                    },
                    "CVE-2020-25685": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/cve/CVE-2020-25685",
                    },
                    "CVE-2020-25684": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/cve/CVE-2020-25684",
                    },
                    "CVE-2019-14834": {
                      cvss_score: "4.3",
                      cve_link: "https://vulners.com/cve/CVE-2019-14834",
                    },
                    "CBF3EF2D-3A5B-5110-A374-4A5ADE9AC91A": {
                      cvss_score: "4.3",
                      cve_link:
                        "https://vulners.com/githubexploit/CBF3EF2D-3A5B-5110-A374-4A5ADE9AC91A",
                    },
                  },
                },
              ],
              vulnerability_details: [
                {
                  host: "192.168.50.1",
                  port: 80,
                  vulnerabilities: [
                    {
                      description:
                        "\n  VULNERABLE:\n  Authentication bypass by HTTP verb tampering\n    State: VULNERABLE (Exploitable)\n      This web server contains password protected resources vulnerable to authentication bypass\n      vulnerabilities via HTTP verb tampering. This is often found in web servers that only limit access to the\n       common HTTP methods and in misconfigured .htaccess files.\n             \n    Extra information:\n      \n  URIs suspected to be vulnerable to HTTP verb tampering:\n    /router_logs.html [HEAD]\n    /router_eth_setup.html [HEAD]\n    /router_wireless_password.html [HEAD]\n    /router_rebootCPE.html [HEAD]\n    /router_wireless_settings.html [HEAD]\n    /router_block_sites.html [HEAD]\n    /router_set_password.html [HEAD]\n    /router_support.html [HEAD]\n    /router_rebootinfo.cgi [HEAD]\n    /router_wireless_network_name.html [HEAD]\n    /router_wan_setup.html [HEAD]\n    /router_wireless_channel.html [HEAD]\n    /router_license.html [HEAD]\n  \n    References:\n      https://www.owasp.org/index.php/Testing_for_HTTP_Methods_and_XST_%28OWASP-CM-008%29\n      http://capec.mitre.org/data/definitions/274.html\n      http://www.mkit.com.ar/labs/htexploit/\n      http://www.imperva.com/resources/glossary/http_verb_tampering.html\n",
                      exploit_status: "VULNERABLE (Exploitable)",
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    };
    return res(ctx.status(200), ctx.json(mockResponse));
  }),
];

const server = setupServer(...handlers);

beforeAll(() => server.listen());

// Reset after each test
afterEach(() => {
  server.resetHandlers();
  vi.clearAllMocks();
});

afterAll(() => server.close());

describe("UserPage", () => {
  test("Component renders correctly", async () => {
    let component!: RenderResult;

    // Wait for component to render with data
    await vi.waitFor(
      async () => {
        component = render(
          <MemoryRouter
            initialEntries={["/users/00000000-0000-4000-8000-000000000001"]}
          >
            <Routes>
              <Route path="/users/:user_id" element={<UserPage />} />
            </Routes>
          </MemoryRouter>,
        );
        return component.container.querySelector(".container") !== null;
      },
      { timeout: 10000 },
    );

    // waitFor the API fetch to complete
    await waitFor(() => {
      // Expect page title of user ID
      expect(component.getByText("00000000-0000-4000-8000-000000000001"));
    });

    // Get the first "View" link
    const viewLink = component.getAllByText("View")[0];

    // Assert the href attribute of the "View" link
    expect(viewLink.getAttribute("href")).toBe(`/scans/1`);
  });
});
