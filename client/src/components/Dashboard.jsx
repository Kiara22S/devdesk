// Summary cards with counts calculated from all issues.
export default function Dashboard({ issues }) {
  const count = (test) => issues.filter(test).length;

  const cards = [
    { label: "Total", value: issues.length },
    { label: "Open", value: count((i) => i.status === "open") },
    { label: "In progress", value: count((i) => i.status === "in-progress") },
    { label: "Resolved", value: count((i) => i.status === "resolved") },
    { label: "High priority", value: count((i) => i.priority === "high") },
  ];

  return (
    <section className="dashboard">
      {cards.map((card) => (
        <div className="stat-card" key={card.label}>
          <span className="stat-value">{card.value}</span>
          <span className="stat-label">{card.label}</span>
        </div>
      ))}
    </section>
  );
}