const arrowSVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20' stroke='%239295ad'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`;

type SortBarProps = {
  sortOrder: string;
  setSortOrder: React.Dispatch<React.SetStateAction<string>>;
};

function SortBar({ sortOrder, setSortOrder }: SortBarProps) {
  return (
    <select
      id="sort"
      value={sortOrder}
      onChange={(e) => setSortOrder(e.target.value)}
      className="h-9 text-xs px-3 pr-8 rounded-xl bg-glass border border-glass-border text-text-primary
                 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50
                 transition-all duration-200 appearance-none cursor-pointer"
      style={{
        backgroundImage: arrowSVG,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 8px center",
        backgroundSize: "16px",
      }}
      aria-label="Sort by date"
    >
      <option value="newest" className="bg-surface">Newest First</option>
      <option value="oldest" className="bg-surface">Oldest First</option>
    </select>
  );
}

export default SortBar;
