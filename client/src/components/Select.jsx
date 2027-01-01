import { useId } from "react";
import { FiChevronDown } from "react-icons/fi";

const Select = ({
  label,
  id,
  options = [],
  className = "",
  children,
  ...props
}) => {
  const autoId = useId();
  const selectId = id ?? autoId;

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-zinc-500"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          className={`h-10 w-full appearance-none rounded-lg border border-zinc-300 bg-white py-2 pl-3 pr-10 text-sm text-zinc-900 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-400 disabled:cursor-not-allowed disabled:bg-zinc-50 disabled:text-zinc-500 ${className}`}
          {...props}
        >
          <option value="" disabled>
            {props.placeholder ?? "Select an option"}
          </option>
          {children ?? options.map((opt) => <option key={opt}>{opt}</option>)}
        </select>

        <FiChevronDown
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-950"
          size={16}
        />
      </div>
    </div>
  );
};

export default Select;
