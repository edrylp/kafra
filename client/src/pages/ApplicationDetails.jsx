import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import api from "../api/axios";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import ApplicationDetail from "../components/ApplicationDetail";
import { BsArrowLeft } from "react-icons/bs";
import Spinner from "../components/Spinner";

const ApplicationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadApplication = async () => {
      try {
        setLoading(true);
        setError("");
        setApplication(null);
        const res = await api.get(`/applications/${id}`);
        if (!cancelled) {
          setApplication(res.data?.data ?? null);
        }
      } catch (err) {
        if (!cancelled) {
          if (err.response?.status === 404) {
            setApplication(null);
            setError("");
          } else {
            setError(
              err.response?.data?.message ??
                "Could not load application. Check your connection and try again.",
            );
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadApplication();
    return () => {
      cancelled = true;
    };
  }, [reloadKey, id]);

  const handleDelete = async () => {
    if (!window.confirm(`Delete ${application.position} application?`)) {
      return;
    }
    setIsDeleting(true);
    setDeleteError("");

    try {
      await api.delete(`/applications/${id}`);
      navigate("/");
    } catch (err) {
      setDeleteError(
        err.response?.data?.message ??
          "Could not delete application. Please try again.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return <Spinner />;
    }

    if (error) {
      return (
        <EmptyState title="Something went wrong" description={error}>
          <div className="flex gap-2 justify-center items-center">
            <Button to="/" variant="primary">
              <span>View Applications</span>
            </Button>
            <Button
              variant="secondary"
              onClick={() => setReloadKey((k) => k + 1)}
            >
              Try again
            </Button>
          </div>
        </EmptyState>
      );
    }

    if (!application) {
      return (
        <EmptyState
          title="Application not found"
          description="This application may have been removed or the link is incorrect."
        >
          <Button to="/" variant="primary">
            <span>View Applications</span>
          </Button>
        </EmptyState>
      );
    }
    return (
      <>
        <ApplicationDetail
          application={application}
          onDelete={handleDelete}
          isDeleting={isDeleting}
        />
        {deleteError && (
          <p role="alert" className="mt-4 font-jakarta text-sm text-rose-300">
            {deleteError}
          </p>
        )}
      </>
    );
  };

  return (
    <div className="pb-16 pt-4 sm:pt-6">
      <nav aria-label="Breadcrumb" className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-sm font-jakarta text-sm text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <BsArrowLeft aria-hidden="true" className="h-4 w-4" />
          <span>Applications</span>
        </Link>
      </nav>

      {renderContent()}
    </div>
  );
};

export default ApplicationDetails;
