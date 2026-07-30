type PriorityBadgeProps = {
  priority: "Low" | "Medium" | "High";
};

const styles: Record<string, string> = {
  Low: "bg-priority-low-bg text-priority-low border border-priority-low/20",
  Medium: "bg-priority-medium-bg text-priority-medium border border-priority-medium/20",
  High: "bg-priority-high-bg text-priority-high border border-priority-high/20",
};

const icons: Record<string, string> = {
  Low: "M5 10h14",
  Medium: "M5 10h6m4 0h4",
  High: "M5 10h4m2 0h3m2 0h2",
};

function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${styles[priority] || styles.Low}`}
    >
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d={icons[priority] || icons.Low} />
      </svg>
      {priority}
    </span>
  );
}

export default PriorityBadge;