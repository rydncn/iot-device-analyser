import { expect, describe, test, beforeAll, afterEach, afterAll } from "vitest";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";
import { DashboardPage } from "../../pages/DashboardPage.tsx";

const apiUrl = import.meta.env.VITE_API_URL;

// The console reports one agent as connected once a scan is requested
const server = setupServer(
  http.get(`${apiUrl}/c/console/doscan`, () =>
    HttpResponse.json({ message: "Command queued" }),
  ),
  http.get(`${apiUrl}/c/console/scan-status`, () =>
    HttpResponse.json({ connected_agents: 1 }),
  ),
  http.get(`${apiUrl}/users`, () => HttpResponse.json({ users: [] })),
  http.get(`${apiUrl}/scans`, () => HttpResponse.json({ scans: [] })),
  http.get(`${apiUrl}/vulnerabilities`, () => HttpResponse.json([])),
);

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe("DashboardPage", () => {
  test("Run scan shows the connected agents", async () => {
    const { getByText } = render(<DashboardPage />);
    expect(getByText("Overview").textContent).toBe("Overview");

    fireEvent.click(getByText("Run scan"));

    await waitFor(() => {
      expect(getByText("Connected to 1 agent.", { exact: false }));
    });
    expect(getByText("Scanning...")).toBeDefined();
  });
});
