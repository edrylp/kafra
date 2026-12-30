const STYLES = {
  Applied: "bg-sky-400/10 text-sky-300 border border-sky-400/20",
  Interviewing: "bg-amber-400/10 text-amber-300 border border-amber-400/20",
  Offer: "bg-emerald-400/10 text-emerald-300 border border-emerald-400/20",
  "Offer Declined": "bg-slate-400/10 text-slate-300 border border-slate-400/20",
  "Not Selected": "bg-rose-500/10 text-rose-300 border border-rose-500/20",
  Withdrawn: "bg-zinc-500/10 text-zinc-400 border border-zinc-500/20",
};

const SIZE_CLASSES = {
  sm: "px-2.5 py-1 text-xs",
  md: "px-3.5 py-1.5 font-medium",
};

const StatusBadge = ({ status, size }) => {
  const styleClasses = STYLES[status] ?? STYLES.Withdrawn;
  const sizeClasses = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;
  const classes = [styleClasses, sizeClasses]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={`inline-block rounded-lg capitalize ${classes}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
