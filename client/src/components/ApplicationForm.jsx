import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";
import Input from "./Input";
import Button from "./Button";
import Select from "./Select";

const INITIAL_VALUES = {
  companyName: "",
  position: "",
  status: "",
  dateApplied: "",
  source: "",
  jobLink: "",
  hasCoverLetter: false,
  applicationMethod: "",
  notes: "",
};

const SOURCES = [
  "LinkedIn",
  "Indeed",
  "JobStreet",
  "Kalibrr",
  "Company Career Page",
  "Facebook",
  "Other",
];
const STATUSES = [
  "Applied",
  "Interviewing",
  "Offer",
  "Offer Declined",
  "Not Selected",
  "Withdrawn",
];
const APPLICATION_METHODS = [
  "LinkedIn Easy Apply",
  "Indeed",
  "JobStreet",
  "Kalibrr",
  "Company Career Page",
  "Job Board",
  "Email",
  "Other",
];

const ApplicationForm = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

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
    <div>
      <form
        onSubmit={handleSubmit}
        className="p-4 md:p-8 space-y-4 bg-hover rounded-2xl
    shadow-[0_0_24px_rgba(56,130,246,0.14)]"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Company Name"
            name="companyName"
            value={values.companyName}
            onChange={handleChange}
            placeholder="e.g. Company XYZ"
            required
          />
          <Input
            label="Position"
            name="position"
            value={values.position}
            onChange={handleChange}
            placeholder="e.g. Junior Developer"
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Status"
            name="status"
            value={values.status}
            onChange={handleChange}
            options={STATUSES}
            required
            placeholder="Select status"
          />

          <Input
            type="date"
            label="Date Applied"
            name="dateApplied"
            value={values.dateApplied}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Source"
            name="source"
            value={values.source}
            onChange={handleChange}
            options={SOURCES}
            required
            placeholder="Select source"
          />

          <Select
            label="Application Method"
            name="applicationMethod"
            value={values.applicationMethod}
            onChange={handleChange}
            options={APPLICATION_METHODS}
            required
            placeholder="Select application method"
          />
        </div>

        <Input
          type="url"
          label="Job Link (optional)"
          name="jobLink"
          value={values.jobLink}
          onChange={handleChange}
          placeholder="https://www.linkedin.com/jobs/view/XXXXXXX"
        />

        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-zinc-500">
          <input
            type="checkbox"
            name="hasCoverLetter"
            checked={values.hasCoverLetter}
            onChange={handleChange}
            className="h-4 w-4 rounded border-zinc-300 text-orange-500 focus:ring-orange-400"
          />
          <span>Included a cover letter</span>
        </label>

        <div className="space-y-1.5">
          <label
            htmlFor="notes"
            className="block text-sm font-medium text-zinc-500"
          >
            Notes (optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            value={values.notes}
            onChange={handleChange}
            placeholder="Any important details, contact person, or job description"
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:justify-end">
          <Button
            variant="ghost"
            className="border border-ink rounded-lg"
            onClick={() => {
              setValues(INITIAL_VALUES);
              setError("");
            }}
            disabled={submitting}
          >
            Reset Form
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Adding..." : "Add Application"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ApplicationForm;
