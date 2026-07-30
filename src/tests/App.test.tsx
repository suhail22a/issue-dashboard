import { render, screen, waitFor } from "@testing-library/react";
import App from "../App";
import { vi } from "vitest";

const mockIssues = [
  {
    id: 1,
    title: "Login page is not responsive",
    description: "Test Description",
    status: "Open",
    priority: "High",
    assignee: "Amit",
    createdAt: "2026-07-20",
  },
];

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockIssues),
      })
    )
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

test("renders dashboard title", async () => {
  render(<App />);

  await waitFor(() => {
    expect(
      screen.getByText(/Issue Dashboard/i)
    ).toBeInTheDocument();
  });
});

test("loads issues", async () => {
  render(<App />);

  expect(await screen.findByText(/Login page/i))
    .toBeInTheDocument();
});

test("search input exists", async () => {
  render(<App />);

  await screen.findByText(/Login page/i);

  expect(
    screen.getByPlaceholderText(/Search.*title/i)
  ).toBeInTheDocument();
});