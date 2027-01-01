import { Link } from "react-router";
import { BsArrowLeft } from "react-icons/bs";
import ApplicationForm from "../components/ApplicationForm";

const AddApplication = () => {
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

      <ApplicationForm />
    </div>
  );
};

export default AddApplication;
