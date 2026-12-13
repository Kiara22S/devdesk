// Two dropdowns that choose which issues are shown.
export default function Filters({ filters, onChange }) {
  function update(field, value) {
    onChange({ ...filters, [field]: value });
  }

  return (
    <section className="filters">
      <label>
        Status
        <select
          value={filters.status}
          onChange={(e) => update("status", e.target.value)}
        >
          <option value="all">All</option>
          <option value="open">Open</option>
          <option value="in-progress">In progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </label>
      <label>
        Priority
        <select
          value={filters.priority}
          onChange={(e) => update("priority", e.target.value)}
        >
          <option value="all">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
    </section>
  );
}