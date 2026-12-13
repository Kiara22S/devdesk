import { useEffect, useState } from "react";
import { issueApi } from "./api";
import Dashboard from "./components/Dashboard";
import Filters from "./components/Filters";
import IssueForm from "./components/IssueForm";
import IssueList from "./components/IssueList";
import "./App.css";

function App() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ status: "all", priority: "all" });

  useEffect(() => {
    let ignore = false;

    issueApi.list()
      .then((items) => {
        if (!ignore) setIssues(items);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  async function createIssue(issue) {
    setBusy(true);
    setError("");
    try {
      const created = await issueApi.create(issue);
      setIssues((current) => [created, ...current]);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function changeStatus(id, status) {
    setBusy(true);
    setError("");
    try {
      const updated = await issueApi.update(id, { status });
      setIssues((current) =>
        current.map((issue) => (issue._id === id ? updated : issue))
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteIssue(id) {
    setBusy(true);
    setError("");
    try {
      await issueApi.remove(id);
      setIssues((current) => current.filter((issue) => issue._id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  // Keep only the issues that match both dropdowns.
  const visibleIssues = issues.filter(
    (issue) =>
      (filters.status === "all" || issue.status === filters.status) &&
      (filters.priority === "all" || issue.priority === filters.priority)
  );

  return (
    <main className="app">
      <header>
        <h1>DevDesk Issues</h1>
      </header>
      {error && <div className="error" role="alert">{error}</div>}
      <Dashboard issues={issues} />
      <IssueForm onCreate={createIssue} busy={busy} />
      <Filters filters={filters} onChange={setFilters} />
      <IssueList
        issues={visibleIssues}
        loading={loading}
        onStatusChange={changeStatus}
        onDelete={deleteIssue}
        busy={busy}
      />
    </main>
  );
}

export default App;