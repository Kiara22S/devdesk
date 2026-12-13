import { useState } from "react";

const emptyIssue = {
  title: "",
  description: "",
  priority: "medium",
  assignee: "",
  dueDate: "",
};

// Creates one issue and clears the form.
export default function IssueForm({ onCreate, busy }) {
  const [issue, setIssue] = useState(emptyIssue);

  function change(event) {
    setIssue({ ...issue, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    await onCreate(issue);
    setIssue(emptyIssue);
  }

  return (
    <form className="issue-form" onSubmit={submit}>
      <h2>Create issue</h2>
      <label>
        Title
        <input name="title" value={issue.title} onChange={change} required />
      </label>
      <label>
        Description
        <textarea
          name="description"
          value={issue.description}
          onChange={change}
          required
        />
      </label>
      <div className="form-row">
        <label>
          Priority
          <select name="priority" value={issue.priority} onChange={change}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label>
          Assignee
          <input name="assignee" value={issue.assignee} onChange={change} />
        </label>
        <label>
          Due date
          <input
            type="date"
            name="dueDate"
            value={issue.dueDate}
            onChange={change}
          />
        </label>
      </div>
      <button type="submit" disabled={busy}>Create issue</button>
    </form>
  );
}
