import IssueCard from "./IssueCard";

// Displays loading and issue collection states.
export default function IssueList({ issues, loading, onStatusChange, onDelete, busy }) {
  if (loading) return <p className="muted">Loading issues...</p>;
  if (!issues.length) return <p className="muted">No issues match the current filters.</p>;

  return (
    <section className="issue-list">
      {issues.map((issue) => (
        <IssueCard
          key={issue._id}
          issue={issue}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
          busy={busy}
        />
      ))}
    </section>
  );
}
