import type { Issue } from "../types/Issue";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

type IssueCardProps = {
  issue: Issue;
  onSelect: (issue: Issue) => void;
};

function IssueCard({ issue, onSelect }: IssueCardProps) {
  return (
    <div
      onClick={() => onSelect(issue)}
      className="group issue-card animate-fade-in-up cursor-pointer
                 rounded-2xl border border-glass-border bg-surface-card backdrop-blur-xl
                 p-6 transition-all duration-300 ease-out
                 hover:bg-surface-card-hover hover:border-border-hover hover:shadow-lg hover:shadow-accent/5
                 hover:-translate-y-0.5
                 active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <h2 className="text-lg font-semibold text-text-primary leading-snug group-hover:text-accent-hover transition-colors duration-200">
          {issue.title || "Untitled Issue"}
        </h2>
      </div>

      <p className="text-text-secondary text-sm leading-relaxed mb-5 line-clamp-2">
        {issue.description || "No description available"}
      </p>

      <div className="flex items-center gap-2.5 mb-5 flex-wrap">
        <StatusBadge status={issue.status} />
        <PriorityBadge priority={issue.priority} />
      </div>

      <div className="flex items-center gap-4 pt-4 border-t border-glass-border text-xs text-text-muted">
        <span className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          {issue.assignee || "Unassigned"}
        </span>
        <span className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {issue.createdAt || "Unknown"}
        </span>
      </div>
    </div>
  );
}

export default IssueCard;