import StatusBadge from "./StatusBadge";
import { formatDate } from "../utils/dates";
import Button from "./Button";
import { PiBuildingsDuotone } from "react-icons/pi";

const ApplicationDetail = ({ application, onDelete, isDeleting = false }) => {
  const jobLink = application.jobLink;
  const details = [
    {
      label: "Date applied",
      value: formatDate(application.dateApplied),
    },
    { label: "Source", value: application.source },
    {
      label: "Cover letter",
      value: application.hasCoverLetter ? "Included" : "None Included",
    },
    {
      label: "Application method",
      value: application.applicationMethod,
    },
  ];

  return (
    <>
      <article className="w-full">
        <header className="flex flex-col gap-5 border-b border-rule pb-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <h2 className="wrap-break-word text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {application.position}
            </h2>
            <div className="flex flex-wrap items-center gap-3 mt-1.5 text-muted sm:text-lg">
              <div className="flex min-w-0 items-center gap-2">
                <PiBuildingsDuotone className="shrink-0" aria-hidden="true" />
                <span className="truncate">{application.companyName}</span>
              </div>

              <StatusBadge status={application.status} size="sm" />
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-3 lg:mt-0">
            {jobLink && (
              <Button
                to={jobLink}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                View Job Posting
              </Button>
            )}

            <Button
              to={`/applications/${application._id}/edit`}
              variant="secondary"
            >
              Edit Application
            </Button>

            <Button
              variant="ghost"
              onClick={onDelete}
              disabled={isDeleting || !onDelete}
              className="rounded-lg border border-red-950 bg-red-900 hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </header>

        <dl className="grid grid-cols-2 gap-x-10 gap-y-6 border-b border-rule py-7 text-sm">
          {details.map(({ label, value }) => (
            <div key={label} className="flex min-w-0 flex-col gap-1">
              <dt className="text-muted">{label}</dt>
              <dd className="text-ink wrap-break-word">{value}</dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="notes-heading" className="py-7">
          <h3 id="notes-heading" className="text-sm text-muted">
            Notes
          </h3>
          {application.notes ? (
            <p className="mt-2.5 max-w-[68ch] whitespace-pre-wrap text-sm leading-relaxed text-ink">
              {application.notes}
            </p>
          ) : (
            <p className="mt-2.5 text-sm">No notes added.</p>
          )}
        </section>
      </article>
    </>
  );
};

export default ApplicationDetail;
