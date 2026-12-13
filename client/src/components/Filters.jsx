// Search box, status and priority dropdowns, and an "assigned to me" toggle.
export default function Filters({ filters, onChange }) {
  function update(field, value) {
    onChange({ ...filters, [field]: value });
  }

  return (
    <section className="filters">
      <label className="grow">
        Search
        <input
          type="text"
          placeholder="Title or description"
          value={filters.search}
          onChange={(e) => update("search", e.target.value)}
        />
      </label>
      <label>
        Status
        <select value={filters.status} onChange={(e) => update("status", e.target.value)}>
          <option value="all">All</option>
          <option value="open">Open</option>
          <option value="in-progress">In progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </label>
      <label>
        Priority
        <select value={filters.priority} onChange={(e) => update("priority", e.target.value)}>
          <option value="all">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
      <label>
        My name
        <input
          type="text"
          placeholder="e.g. Kiara"
          value={filters.me}
          onChange={(e) => update("me", e.target.value)}
        />
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={filters.mine}
          onChange={(e) => update("mine", e.target.checked)}
        />
        Assigned to me
      </label>
    </section>
  );
}