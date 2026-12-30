const StatCard = ({ stat }) => {
  return (
    <div className="h-full border border-rule rounded-2xl">
      <div className="flex flex-col p-5">
        {/* Stat Label */}
        <h3 className="font-jakarta text-sm text-muted">
          {stat.label}
        </h3>

        {/* Stat Value */}
        <p className="mt-2 text-3xl font-semibold text-ink sm:text-6xl">
          {stat.value}
        </p>
        {stat.note && (
          <p className="hidden sm:inline-block mt-2 font-jakarta text-xs text-muted">
            {stat.note}
          </p>
        )}
      </div>
    </div>
  );
};

export default StatCard;
