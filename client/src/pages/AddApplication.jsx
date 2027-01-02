import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { BsArrowLeft } from "react-icons/bs";
import ApplicationForm from "../components/ApplicationForm";
import api from "../api/axios";
import { INITIAL_VALUES } from "../utils/applicationForm";

const AddApplication = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError("");
    setSubmitting(true);

    try {
      await api.post("/applications", values);
      navigate("/", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ??
          "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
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

      <h1 className="mb-6 text-2xl font-semibold tracking-[-0.02em] text-ink">
        Add Application
      </h1>

      <ApplicationForm
        onSubmit={handleSubmit}
        onReset={() => {
          setValues(INITIAL_VALUES);
          setError("");
        }}
        values={values}
        setValues={setValues}
        error={error}
        submitting={submitting}
      />
    </div>
  );
};

export default AddApplication;
