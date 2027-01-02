import { Link, useNavigate, useParams } from "react-router";
import { useState, useEffect } from "react";
import { BsArrowLeft } from "react-icons/bs";
import ApplicationForm from "../components/ApplicationForm";
import api from "../api/axios";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import { toFormValues } from "../utils/applicationForm";
import Spinner from "../components/Spinner";

const EditApplication = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(null);
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const backToList = loadError || (!loading && !application);

  useEffect(() => {
    let cancelled = false;

    const loadApplication = async () => {
      try {
        setLoading(true);
        setLoadError("");
        setApplication(null);
        setInitialValues(null);
        setSubmitError("");
        const res = await api.get(`/applications/${id}`);
        const data = res.data?.data;
        if (!cancelled) {
          const normalized = data ? toFormValues(data) : null;
          setInitialValues(normalized);
          setApplication(normalized);
        }
      } catch (err) {
        if (!cancelled) {
          if (err.response?.status === 404) {
            setApplication(null);
            setLoadError("");
          } else {
            setLoadError(
              err.response?.data?.message ??
                "Could not load application form. Check your connection and try again.",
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError("");
    setSubmitting(true);

    try {
      await api.patch(`/applications/${id}`, application);
      navigate(`/applications/${id}`, { replace: true });
    } catch (err) {
      setSubmitError(
        err.response?.data?.message ??
          "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };
  const renderContent = () => {
    if (loading) {
      return <Spinner />;
    }

    if (loadError) {
      return (
        <EmptyState title="Something went wrong" description={loadError}>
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
      <ApplicationForm
        onSubmit={handleSubmit}
        onReset={() => {
          setApplication(initialValues);
          setSubmitError("");
        }}
        values={application}
        setValues={setApplication}
        error={submitError}
        submitting={submitting}
        submitLabel="Update Application"
        submittingLabel="Updating..."
        resetLabel="Revert Changes"
      />
    );
  };

  return (
    <div className="pb-16 pt-4 sm:pt-6">
      <nav aria-label="Breadcrumb" className="mb-8">
        <Link
          to={backToList ? "/" : `/applications/${id}`}
          className="inline-flex items-center gap-2 rounded-sm font-jakarta text-sm text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <BsArrowLeft aria-hidden="true" className="h-4 w-4" />
          <span>
            {backToList ? "Back to applications" : "Back to application"}
          </span>
        </Link>
      </nav>

      <h1 className="mb-6 text-2xl font-semibold tracking-[-0.02em] text-ink">
        Edit Application
      </h1>

      {renderContent()}
    </div>
  );
};

export default EditApplication;
