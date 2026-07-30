import type { Issue } from "../types/Issue";

export async function fetchIssues(): Promise<Issue[]> {
  const response = await fetch("/issues.json");

  if (!response.ok) {
    throw new Error("Failed to load issues");
  }

  const data = await response.json();

  return data;
}