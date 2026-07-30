type StatusBadgeProps = {
  status: "Open" | "In Progress" | "Resolved";
};

const styles: Record<string, string> = {
  Open: "bg-info-bg text-info border border-info/20",
  "In Progress": "bg-warning-bg text-warning border border-warning/20",
  Resolved: "bg-success-bg text-success border border-success/20",
};

const dots: Record<string, string> = {
  Open: "bg-info",
  "In Progress": "bg-warning",
  Resolved: "bg-success",
};

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${styles[status] || styles.Open}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status] || dots.Open}`} />
      {status}
    </span>
  );
}

export default StatusBadge;