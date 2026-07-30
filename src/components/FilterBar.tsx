const arrowSVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20' stroke='%239295ad'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`;

type FilterBarProps = {
  status: string;
  setStatus: React.Dispatch<React.SetStateAction<string>>;
  priority: string;
  setPriority: React.Dispatch<React.SetStateAction<string>>;
  clearFilters: () => void;
};

function FilterBar({
  status,
  setStatus,
  priority,
  setPriority,
  clearFilters,
}: FilterBarProps) {
  const hasActiveFilters = status !== "All" || priority !== "All";

  const selectClass =
    "h-9 text-xs px-3 pr-8 rounded-xl bg-glass border border-glass-border text-text-primary " +
    "focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50 " +
    "transition-all duration-200 appearance-none cursor-pointer min-w-[120px]";

  return (
    <>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className={selectClass}
        style={{
          backgroundImage: arrowSVG,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 8px center",
          backgroundSize: "16px",
        }}
        aria-label="Filter by status"
      >
        <option value="All" className="bg-surface">All Status</option>
        <option value="Open" className="bg-surface">Open</option>
        <option value="In Progress" className="bg-surface">In Progress</option>
        <option value="Resolved" className="bg-surface">Resolved</option>
      </select>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className={selectClass}
        style={{
          backgroundImage: arrowSVG,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 8px center",
          backgroundSize: "16px",
        }}
        aria-label="Filter by priority"
      >
        <option value="All" className="bg-surface">All Priority</option>
        <option value="High" className="bg-surface">High</option>
        <option value="Medium" className="bg-surface">Medium</option>
        <option value="Low" className="bg-surface">Low</option>
      </select>

      <button
        onClick={clearFilters}
        disabled={!hasActiveFilters}
        className={`h-9 px-3 rounded-xl text-xs font-medium
          transition-all duration-200 flex items-center gap-1.5
          focus:outline-none focus:ring-2
          ${hasActiveFilters
            ? "bg-danger/10 text-danger hover:bg-danger/20 focus:ring-danger/30 border border-danger/20"
            : "bg-glass text-text-muted border border-glass-border cursor-not-allowed opacity-50"
          }`}
        aria-label="Clear all filters"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
        Clear
      </button>
    </>
  );
}

export default FilterBar;
