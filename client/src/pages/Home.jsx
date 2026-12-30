import Stats from "../components/Stats";
import { useEffect, useState } from "react";
import api from "../api/axios";
import ApplicationTable from "../components/ApplicationTable";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";

const Home = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadApplications = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/applications");
        if (!cancelled) {
          setApplications(res.data?.data ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ??
              "Could not load applications. Check your connection and try again.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadApplications();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const totalSent = applications.length;

  const renderContent = () => {
    if (loading) {
      return (
        <p className="border-y border-rule py-12 text-center font-jakarta text-sm text-muted">
          Loading applications...
        </p>
      );
    }

    if (error) {
      return (
        <EmptyState title="Something went wrong" description={error}>
          <Button
            variant="secondary"
            onClick={() => setReloadKey((k) => k + 1)}
          >
            Try again
          </Button>
        </EmptyState>
      );
    }

    if (applications.length === 0) {
      return (
        <EmptyState
          title="No applications yet"
          description="Add one to get started."
        >
          <Button to="/applications/new" variant="primary">
            <span>Add Application</span>
          </Button>
        </EmptyState>
      );
    }

    return <ApplicationTable applications={applications} />;
  };

  return (
    <div className="space-y-12 pb-12 pt-4">
      <Stats applications={applications} isLoading={loading} />

      <section aria-labelledby="applications-heading">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h1
            id="applications-heading"
            className="font-outfit text-2xl font-semibold tracking-[-0.02em] text-ink"
          >
            Applications
          </h1>
          {!loading && !error && (
            <span className="font-jakarta text-sm text-muted tabular-nums">
              {totalSent} total
            </span>
          )}
        </div>

        {renderContent()}
      </section>
    </div>
  );
};

export default Home;
