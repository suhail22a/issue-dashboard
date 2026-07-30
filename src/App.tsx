import { useEffect, useState } from "react";
import { fetchIssues } from "./services/issueService";
import IssueList from "./components/IssueList";
import type { Issue } from "./types/Issue";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import SortBar from "./components/SortBar";
import IssueModal from "./components/IssueModal";

function LoadingSpinner() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <div className="w-10 h-10 border-2 border-accent/30 border-t-accent rounded-full" style={{ animation: 'spin 0.8s linear infinite' }}></div>
      <p className="text-text-secondary text-lg font-medium animate-pulse">
        Loading issues...
      </p>
    </div>
  );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6">
      <div className="w-16 h-16 rounded-full bg-danger/10 flex items-center justify-center">
        <svg className="w-8 h-8 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      </div>
      <h2 className="text-xl font-semibold text-text-primary">{message}</h2>
      <p className="text-text-secondary text-sm">Something went wrong while fetching the issue data.</p>
      <button
        onClick={onRetry}
        className="px-6 py-2.5 rounded-xl bg-accent/10 text-accent-hover font-medium
                   hover:bg-accent/20 transition-all duration-200
                   focus:outline-none focus:ring-2 focus:ring-accent/30"
      >
        Try Again
      </button>
    </div>
  );
}

function App() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const updateIssueStatus = (id: number, status: Issue["status"]) => {
    const updated = issues.map((issue) =>
      issue.id === id ? { ...issue, status } : issue
    );
    setIssues(updated);
    localStorage.setItem("issues", JSON.stringify(updated));
    setSelectedIssue(updated.find((i) => i.id === id) || null);
  };

  const filteredIssues = issues
    .filter((issue) => {
      const matchesSearch = issue.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesStatus = status === "All" || issue.status === status;
      const matchesPriority = priority === "All" || issue.priority === priority;
      return matchesSearch && matchesStatus && matchesPriority;
    })
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });

  const loadIssues = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchIssues();
      const saved = localStorage.getItem("issues");
      if (saved) {
        setIssues(JSON.parse(saved));
      } else {
        setIssues(data);
      }
    } catch {
      setError("Failed to load issues.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIssues();
  }, []);

  const clearFilters = () => {
    setSearch("");
    setStatus("All");
    setPriority("All");
    setSortOrder("newest");
  };

  const hasActiveFilters = search || status !== "All" || priority !== "All" || sortOrder !== "newest";

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState message={error} onRetry={loadIssues} />;

  return (
    <div className="min-h-screen">
      {/* Minimal Header */}
      <header className="border-b border-glass-border bg-surface-card backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold tracking-tight text-text-primary">
              Issue Dashboard
            </h1>
            <span className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-subtle text-accent text-xs font-medium">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              {filteredIssues.length} / {issues.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <span className="text-xs text-text-muted hidden sm:inline">
                {filteredIssues.length} result{filteredIssues.length !== 1 ? "s" : ""}
              </span>
            )}
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-xl flex items-center justify-center
                         bg-glass border border-glass-border text-text-secondary
                         hover:text-text-primary hover:bg-glass-hover hover:border-border-hover
                         transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent/30"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* Controls Strip — compact, inline, modern */}
        <div className="flex flex-col lg:flex-row gap-3 mb-6 p-4 rounded-2xl bg-surface-card backdrop-blur-xl border border-glass-border">
          <div className="flex-1 min-w-0">
            <SearchBar search={search} setSearch={setSearch} />
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <FilterBar
              status={status}
              setStatus={setStatus}
              priority={priority}
              setPriority={setPriority}
              clearFilters={clearFilters}
            />
            <SortBar sortOrder={sortOrder} setSortOrder={setSortOrder} />
          </div>
        </div>

        {/* Issues Section */}
        <IssueList
          issues={filteredIssues}
          onSelect={setSelectedIssue}
        />
      </main>

      {/* Issue Modal */}
      <IssueModal
        issue={selectedIssue}
        onClose={() => setSelectedIssue(null)}
        onStatusChange={updateIssueStatus}
      />
    </div>
  );
}

export default App;
