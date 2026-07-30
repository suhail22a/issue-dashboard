import type { Issue } from "../types/Issue";
import IssueCard from "./IssueCard";

type IssueListProps = {
  issues: Issue[];
  onSelect: (issue: Issue) => void;
};

function IssueList({ issues, onSelect }: IssueListProps) {
  if (issues.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-6 animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-glass border border-glass-border flex items-center justify-center mb-4">
          <svg className="w-7 h-7 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-text-secondary text-lg font-medium">No issues found</p>
        <p className="text-text-muted text-sm mt-1">Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {issues.map((issue) => (
        <IssueCard
          key={issue.id}
          issue={issue}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default IssueList;