const nextStatuses = {
  open: { label: "Start progress", status: "in-progress" },
  "in-progress": { label: "Resolve", status: "resolved" },
  resolved: { label: "Reopen", status: "open" },
};

// An issue is overdue if its due date has passed and it is not resolved.
function isOverdue(issue) {
  if (!issue.dueDate || issue.status === "resolved") return false;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  return new Date(issue.dueDate) < startOfToday;
}

// Shows one issue and only its valid next status action.
export default function IssueCard({ issue, onStatusChange, onDelete, busy }) {
  const next = nextStatuses[issue.status];
  const overdue = isOverdue(issue);

  return (
    <article className={`issue-card ${overdue ? "overdue" : ""}`}>
      <div>
        <div className="issue-heading">
          <h3>{issue.title}</h3>
          <span className={`status ${issue.status}`}>{issue.status}</span>
          {overdue && <span className="overdue-label">Overdue</span>}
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