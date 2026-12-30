import { Link } from "react-router";
import Button from "./Button";
import { HiPlusCircle } from "react-icons/hi2";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 bg-canvas">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2.5 px-4 py-3">
        {/* Brand */}
        <Link
          to="/"
          className="order-1 inline-flex items-center gap-2 rounded-lg py-1 pr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <div className="flex flex-col">
            <span className="text-white text-2xl font-extrabold">Kafra</span>
            <span className="text-gray-400 text-sm leading-none">
              Application Tracker
            </span>
          </div>
        </Link>

        {/* Right side */}
        <div className="order-3 ml-auto flex items-center gap-5 text-sm sm:text-base md:order-4">
          <Button to="/applications/new" variant="accent">
            <HiPlusCircle className="w-5 h-5" />
            <span>Add Application</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
