const MS_PER_DAY = 86_400_000;

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export const SEARCH_START = "2026-11-24";
export const UNEMPLOYMENT_START = "2025-08-16";

export const getDaysSince = (isoDate, now = new Date()) => {
  const [year, month, day] = isoDate.split("-").map(Number);
  const start = Date.UTC(year, month - 1, day);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.floor((today - start) / MS_PER_DAY));
};

export const formatDate = (isoDate) =>
  DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
