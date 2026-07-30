import type { Issue } from "../types/Issue";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

type IssueModalProps = {
  issue: Issue | null;
  onClose: () => void;
  onStatusChange: (id: number, status: Issue["status"]) => void;
};

const statusBarColors: Record<string, string> = {
  Open: "bg-info",
  "In Progress": "bg-warning",
  Resolved: "bg-success",
};

const statusSelectColors: Record<string, string> = {
  Open: "border-info/40 text-info",
  "In Progress": "border-warning/40 text-warning",
  Resolved: "border-success/40 text-success",
};

function IssueModal({ issue, onClose, onStatusChange }: IssueModalProps) {
  if (!issue) return null;

  const barColor = statusBarColors[issue.status] || "bg-text-muted";
  const selectColor = statusSelectColors[issue.status] || "";

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="pointer-events-auto w-full max-w-lg animate-slide-up
                      rounded-2xl border border-glass-border bg-surface-card backdrop-blur-2xl
                      shadow-2xl shadow-black/30 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={issue.title}
        >
          {/* Colored Status Bar */}
          <div className={`h-1.5 w-full ${barColor} opacity-80`} />

          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-5 pb-2">
            <StatusBadge status={issue.status} />
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center
                         text-text-muted hover:text-text-primary hover:bg-glass 
                         transition-all duration-200"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="px-6 pb-2">
            <h2 className="text-2xl font-bold text-text-primary mb-3 leading-snug">
              {issue.title}
            </h2>

            <p className="text-text-secondary leading-relaxed text-sm mb-6">
              {issue.description}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-xl bg-glass border border-glass-border">
                <p className="text-text-muted text-[10px] font-semibold uppercase tracking-widest mb-1.5">Assignee</p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-accent-subtle flex items-center justify-center text-accent text-xs font-bold">
                    {issue.assignee.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <p className="text-text-primary text-sm font-medium">{issue.assignee}</p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-glass border border-glass-border">
                <p className="text-text-muted text-[10px] font-semibold uppercase tracking-widest mb-1.5">Priority</p>
                <PriorityBadge priority={issue.priority} />
              </div>
              <div className="p-3 rounded-xl bg-glass border border-glass-border">
                <p className="text-text-muted text-[10px] font-semibold uppercase tracking-widest mb-1.5">Created</p>
                <p className="text-text-primary text-sm font-medium">{issue.createdAt}</p>
              </div>
              <div className="p-3 rounded-xl bg-glass border border-glass-border">
                <p className="text-text-muted text-[10px] font-semibold uppercase tracking-widest mb-1.5">Issue ID</p>
                <p className="text-text-primary text-sm font-medium">#{issue.id}</p>
              </div>
            </div>

            {/* Status Update */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                Update Status
              </label>
              <div className="relative">
                {/* Colored indicator dot */}
                <div className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${barColor} z-10`} />
                <select
                  value={issue.status}
                  onChange={(e) =>
                    onStatusChange(issue.id, e.target.value as Issue["status"])
                  }
                  className={`w-full pl-7 pr-10 py-2.5 rounded-xl text-sm font-medium
                             bg-glass border-2 text-text-primary
                             focus:outline-none focus:ring-2 focus:ring-accent/30
                             transition-all duration-200 appearance-none cursor-pointer
                             ${selectColor}`}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20' stroke='%239295ad'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 12px center',
                    backgroundSize: '20px',
                  }}
                >
                  <option value="Open" className="bg-surface text-info font-medium">Open</option>
                  <option value="In Progress" className="bg-surface text-warning font-medium">In Progress</option>
                  <option value="Resolved" className="bg-surface text-success font-medium">Resolved</option>
                </select>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 pb-5 pt-1 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl
                         bg-accent/10 text-accent-hover font-medium text-sm
                         hover:bg-accent/20 transition-all duration-200
                         focus:outline-none focus:ring-2 focus:ring-accent/30"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default IssueModal;