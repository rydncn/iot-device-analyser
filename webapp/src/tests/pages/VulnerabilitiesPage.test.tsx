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
import { VulnerabilitiesPage } from "../../pages/VulnerabilitiesPage.tsx";
import { setupServer } from "msw/node";
import { rest } from "msw";
import { MemoryRouter, Route, Routes } from "react-router-dom";

const apiUrl = import.meta.env.VITE_API_URL;

export const handlers = [
  rest.get(`${apiUrl}/vulnerabilities`, (_req, res, ctx) => {
    // Mock the response from the API
    const mockResponse = [
      {
        host: "192.168.50.1",
        port: 53,
        username: "00000000-0000-4000-8000-000000000001",
        vulnerabilities: {
          "79068BEF-A572-5A8A-88D0-177524BDAAFE": {
            cve_link:
              "https://vulners.com/githubexploit/79068BEF-A572-5A8A-88D0-177524BDAAFE",
            cvss_score: "5.0",
          },
          "CBF3EF2D-3A5B-5110-A374-4A5ADE9AC91A": {
            cve_link:
              "https://vulners.com/githubexploit/CBF3EF2D-3A5B-5110-A374-4A5ADE9AC91A",
            cvss_score: "4.3",
          },
          "CVE-2019-14834": {
            cve_link: "https://vulners.com/cve/CVE-2019-14834",
            cvss_score: "4.3",
          },
          "CVE-2020-25681": {
            cve_link: "https://vulners.com/cve/CVE-2020-25681",
            cvss_score: "8.3",
          },
          "CVE-2020-25682": {
            cve_link: "https://vulners.com/cve/CVE-2020-25682",
            cvss_score: "8.3",
          },
          "CVE-2020-25683": {
            cve_link: "https://vulners.com/cve/CVE-2020-25683",
            cvss_score: "7.1",
          },
          "CVE-2020-25684": {
            cve_link: "https://vulners.com/cve/CVE-2020-25684",
            cvss_score: "4.3",
          },
          "CVE-2020-25685": {
            cve_link: "https://vulners.com/cve/CVE-2020-25685",
            cvss_score: "4.3",
          },
          "CVE-2020-25686": {
            cve_link: "https://vulners.com/cve/CVE-2020-25686",
            cvss_score: "4.3",
          },
          "CVE-2020-25687": {
            cve_link: "https://vulners.com/cve/CVE-2020-25687",
            cvss_score: "7.1",
          },
          "CVE-2021-3448": {
            cve_link: "https://vulners.com/cve/CVE-2021-3448",
            cvss_score: "4.3",
          },
          "CVE-2022-0934": {
            cve_link: "https://vulners.com/cve/CVE-2022-0934",
            cvss_score: "5.0",
          },
          "CVE-2023-28450": {
            cve_link: "https://vulners.com/cve/CVE-2023-28450",
            cvss_score: "5.0",
          },
          "OSV:CVE-2020-25685": {
            cve_link: "https://vulners.com/osv/OSV:CVE-2020-25685",
            cvss_score: "4.3",
          },
          "PRION:CVE-2021-3448": {
            cve_link: "https://vulners.com/prion/PRION:CVE-2021-3448",
            cvss_score: "4.3",
          },
          "PRION:CVE-2022-0934": {
            cve_link: "https://vulners.com/prion/PRION:CVE-2022-0934",
            cvss_score: "5.0",
          },
          "PRION:CVE-2023-28450": {
            cve_link: "https://vulners.com/prion/PRION:CVE-2023-28450",
            cvss_score: "5.0",
          },
        },
      },
      {
        host: "192.168.50.1",
        port: 53,
        username: "00000000-0000-4000-8000-000000000001",
        vulnerabilities: {
          "79068BEF-A572-5A8A-88D0-177524BDAAFE": {
            cve_link:
              "https://vulners.com/githubexploit/79068BEF-A572-5A8A-88D0-177524BDAAFE",
            cvss_score: "5.0",
          },
          "CBF3EF2D-3A5B-5110-A374-4A5ADE9AC91A": {
            cve_link:
              "https://vulners.com/githubexploit/CBF3EF2D-3A5B-5110-A374-4A5ADE9AC91A",
            cvss_score: "4.3",
          },
          "CVE-2019-14834": {
            cve_link: "https://vulners.com/cve/CVE-2019-14834",
            cvss_score: "4.3",
          },
          "CVE-2020-25681": {
            cve_link: "https://vulners.com/cve/CVE-2020-25681",
            cvss_score: "8.3",
          },
          "CVE-2020-25682": {
            cve_link: "https://vulners.com/cve/CVE-2020-25682",
            cvss_score: "8.3",
          },
          "CVE-2020-25683": {
            cve_link: "https://vulners.com/cve/CVE-2020-25683",
            cvss_score: "7.1",
          },
          "CVE-2020-25684": {
            cve_link: "https://vulners.com/cve/CVE-2020-25684",
            cvss_score: "4.3",
          },
          "CVE-2020-25685": {
            cve_link: "https://vulners.com/cve/CVE-2020-25685",
            cvss_score: "4.3",
          },
          "CVE-2020-25686": {
            cve_link: "https://vulners.com/cve/CVE-2020-25686",
            cvss_score: "4.3",
          },
          "CVE-2020-25687": {
            cve_link: "https://vulners.com/cve/CVE-2020-25687",
            cvss_score: "7.1",
          },
          "CVE-2021-3448": {
            cve_link: "https://vulners.com/cve/CVE-2021-3448",
            cvss_score: "4.3",
          },
          "CVE-2022-0934": {
            cve_link: "https://vulners.com/cve/CVE-2022-0934",
            cvss_score: "5.0",
          },
          "CVE-2023-28450": {
            cve_link: "https://vulners.com/cve/CVE-2023-28450",
            cvss_score: "5.0",
          },
          "OSV:CVE-2020-25685": {
            cve_link: "https://vulners.com/osv/OSV:CVE-2020-25685",
            cvss_score: "4.3",
          },
          "PRION:CVE-2021-3448": {
            cve_link: "https://vulners.com/prion/PRION:CVE-2021-3448",
            cvss_score: "4.3",
          },
          "PRION:CVE-2022-0934": {
            cve_link: "https://vulners.com/prion/PRION:CVE-2022-0934",
            cvss_score: "5.0",
          },
          "PRION:CVE-2023-28450": {
            cve_link: "https://vulners.com/prion/PRION:CVE-2023-28450",
            cvss_score: "5.0",
          },
        },
      },
      {
        host: "192.168.50.1",
        port: 53,
        username: "00000000-0000-4000-8000-000000000001",
        vulnerabilities: {
          "79068BEF-A572-5A8A-88D0-177524BDAAFE": {
            cve_link:
              "https://vulners.com/githubexploit/79068BEF-A572-5A8A-88D0-177524BDAAFE",
            cvss_score: "5.0",
          },
          "CBF3EF2D-3A5B-5110-A374-4A5ADE9AC91A": {
            cve_link:
              "https://vulners.com/githubexploit/CBF3EF2D-3A5B-5110-A374-4A5ADE9AC91A",
            cvss_score: "4.3",
          },
          "CVE-2019-14834": {
            cve_link: "https://vulners.com/cve/CVE-2019-14834",
            cvss_score: "4.3",
          },
          "CVE-2020-25681": {
            cve_link: "https://vulners.com/cve/CVE-2020-25681",
            cvss_score: "8.3",
          },
          "CVE-2020-25682": {
            cve_link: "https://vulners.com/cve/CVE-2020-25682",
            cvss_score: "8.3",
          },
          "CVE-2020-25683": {
            cve_link: "https://vulners.com/cve/CVE-2020-25683",
            cvss_score: "7.1",
          },
          "CVE-2020-25684": {
            cve_link: "https://vulners.com/cve/CVE-2020-25684",
            cvss_score: "4.3",
          },
          "CVE-2020-25685": {
            cve_link: "https://vulners.com/cve/CVE-2020-25685",
            cvss_score: "4.3",
          },
          "CVE-2020-25686": {
            cve_link: "https://vulners.com/cve/CVE-2020-25686",
            cvss_score: "4.3",
          },
          "CVE-2020-25687": {
            cve_link: "https://vulners.com/cve/CVE-2020-25687",
            cvss_score: "7.1",
          },
          "CVE-2021-3448": {
            cve_link: "https://vulners.com/cve/CVE-2021-3448",
            cvss_score: "4.3",
          },
          "CVE-2022-0934": {
            cve_link: "https://vulners.com/cve/CVE-2022-0934",
            cvss_score: "5.0",
          },
          "CVE-2023-28450": {
            cve_link: "https://vulners.com/cve/CVE-2023-28450",
            cvss_score: "5.0",
          },
          "OSV:CVE-2020-25685": {
            cve_link: "https://vulners.com/osv/OSV:CVE-2020-25685",
            cvss_score: "4.3",
          },
          "PRION:CVE-2021-3448": {
            cve_link: "https://vulners.com/prion/PRION:CVE-2021-3448",
            cvss_score: "4.3",
          },
          "PRION:CVE-2022-0934": {
            cve_link: "https://vulners.com/prion/PRION:CVE-2022-0934",
            cvss_score: "5.0",
          },
          "PRION:CVE-2023-28450": {
            cve_link: "https://vulners.com/prion/PRION:CVE-2023-28450",
            cvss_score: "5.0",
          },
        },
      },
    ];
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

describe("VulnerabilitiesPage", () => {
  test("Component renders correctly", async () => {
    let component!: RenderResult;

    // Wait for the component to render
    await vi.waitFor(
      async () => {
        component = render(
          <MemoryRouter initialEntries={["/vulnerabilities"]}>
            <Routes>
              <Route
                path="/vulnerabilities"
                element={<VulnerabilitiesPage />}
              />
            </Routes>
          </MemoryRouter>,
        );
        return component.container.querySelector(".container") !== null;
      },
      { timeout: 10000 },
    );

    // waitFor the API fetch to complete
    await waitFor(() => {
      // Get the page title
      expect(component.getByTestId("vulnerabilities-title"));
      // Get 17 in table
      expect(component.getAllByText("17")[0]);
    });
  });
});
