import { Link } from "react-router";

const BASE_CLASSES =
  "inline-flex items-center justify-center font-medium tracking-[-0.01em] whitespace-nowrap cursor-pointer select-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50";

const VARIANT_CLASSES = {
  primary:
    "border border-white rounded-lg bg-white text-black",
  secondary:
    "border border-white rounded-lg bg-canvas text-white",
  accent:
    "border border-orange-400 rounded-lg bg-orange-400 text-black",
  ghost: "text-white",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3 gap-1.5",
  md: "h-10 px-3 sm:px-3.5 gap-1.5",
  icon: "h-10 w-10 rounded-full",
};

const Button = ({
  variant = "primary",
  size = "md",
  to,
  type = "button",
  className = "",
  disabled = false,
  children,
  ...props
}) => {
  const variantClasses = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary;
  const sizeClasses = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;

  const classes = [BASE_CLASSES, variantClasses, sizeClasses, className]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link
        to={to}
        {...props}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : props.tabIndex}
        className={`${classes}${disabled ? " pointer-events-none opacity-50" : ""}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
