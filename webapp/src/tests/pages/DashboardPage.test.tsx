import {
  expect,
  describe,
  test,
  beforeAll,
  afterEach,
  afterAll,
} from "vitest";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { setupServer } from "msw/node";
import { rest } from "msw";
import { DashboardPage } from "../../pages/DashboardPage.tsx";

const apiUrl = import.meta.env.VITE_API_URL;

// The console reports one agent as connected once a scan is requested
const server = setupServer(
  rest.get(`${apiUrl}/c/console/doscan`, (_req, res, ctx) =>
    res(ctx.json({ message: "Command queued" })),
  ),
  rest.get(`${apiUrl}/c/console/scan-status`, (_req, res, ctx) =>
    res(ctx.json({ connected_agents: 1 })),
  ),
  rest.get(`${apiUrl}/users`, (_req, res, ctx) => res(ctx.json({ users: [] }))),
  rest.get(`${apiUrl}/scans`, (_req, res, ctx) => res(ctx.json({ scans: [] }))),
  rest.get(`${apiUrl}/vulnerabilities`, (_req, res, ctx) => res(ctx.json([]))),
);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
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
