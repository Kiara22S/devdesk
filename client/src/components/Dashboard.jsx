import {
  AlertIcon, CheckIcon, CircleIcon, ClockIcon, FlagIcon, ListIcon,
} from "./Icons";

// An issue is overdue if its due date has passed and it is not resolved.
function isOverdue(issue) {
  if (!issue.dueDate || issue.status === "resolved") return false;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  return new Date(issue.dueDate) < startOfToday;
}

// Stat cards, recent activity and a priority breakdown built from the issues.
export default function Dashboard({ issues }) {
  const count = (test) => issues.filter(test).length;

  const cards = [
    { label: "Total", value: issues.length, icon: <ListIcon />, tone: "indigo" },
    { label: "Open", value: count((i) => i.status === "open"), icon: <CircleIcon />, tone: "blue" },
    { label: "In progress", value: count((i) => i.status === "in-progress"), icon: <ClockIcon />, tone: "amber" },
    { label: "Resolved", value: count((i) => i.status === "resolved"), icon: <CheckIcon />, tone: "green" },
    { label: "High priority", value: count((i) => i.priority === "high"), icon: <FlagIcon />, tone: "red" },
    { label: "Overdue", value: count(isOverdue), icon: <AlertIcon />, tone: "red" },
  ];

  // Flatten every issue's history, then show the 10 newest entries.
  const activity = issues
    .flatMap((issue) =>
      (issue.history || []).map((h) => ({ ...h, title: issue.title }))
    )
    .sort((a, b) => new Date(b.changedAt) - new Date(a.changedAt))
    .slice(0, 10);

  const priorities = ["high", "medium", "low"].map((p) => ({
    name: p,
    value: count((i) => i.priority === p),
  }));

  return (
    <>
      <section className="dashboard">
        {cards.map((card) => (
          <div className="stat-card" key={card.label}>
            <span className={`stat-icon ${card.tone}`}>{card.icon}</span>
            <span className="stat-value">{card.value}</span>
            <span className="stat-label">{card.label}</span>
          </div>
        ))}
      </section>

      <section className="panels">
        <div className="panel">
          <h2>Recent activity</h2>
          {activity.length === 0 && <p className="muted">No activity yet.</p>}
          <ul className="activity">
            {activity.map((a, index) => (
              <li key={index}>
                <strong>{a.title}</strong>
                <span>{a.action} · {a.status}</span>
                <time>{new Date(a.changedAt).toLocaleString()}</time>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h2>Priority breakdown</h2>
          {priorities.map((p) => (
            <div className="bar-row" key={p.name}>
              <span className="bar-name">{p.name}</span>
              <div className="bar-track">
                <div
                  className={`bar-fill ${p.name}`}
                  style={{ width: issues.length ? `${(p.value / issues.length) * 100}%` : "0%" }}
                />
              </div>
              <span className="bar-count">{p.value}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}