const nextStatuses = {
  open: { label: "Start progress", status: "in-progress" },
  "in-progress": { label: "Resolve", status: "resolved" },
  resolved: { label: "Reopen", status: "open" },
};

// Shows one issue and only its valid next status action.
export default function IssueCard({ issue, onStatusChange, onDelete, busy }) {
  const next = nextStatuses[issue.status];

  return (
    <article className="issue-card">
      <div>
        <div className="issue-heading">
          <h3>{issue.title}</h3>
          <span className={`status ${issue.status}`}>{issue.status}</span>
        </div>
        <p>{issue.description}</p>
        <div className="issue-meta">
          <span>Priority: {issue.priority}</span>
          {issue.assignee && <span>Assignee: {issue.assignee}</span>}
          {issue.dueDate && (
            <span>Due: {new Date(issue.dueDate).toLocaleDateString()}</span>
          )}
        </div>
      </div>
      <div className="issue-actions">
        {next && (
          <button
            type="button"
            onClick={() => onStatusChange(issue._id, next.status)}
            disabled={busy}
          >
            {next.label}
          </button>
        )}
        <button
          type="button"
          className="delete"
          onClick={() => onDelete(issue._id)}
          disabled={busy}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
