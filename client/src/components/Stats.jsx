import {
  SEARCH_START,
  UNEMPLOYMENT_START,
  formatDate,
  getDaysSince,
} from "../utils/dates";
import StatCard from "./StatCard";

const Stats = ({ applications = [], isLoading }) => {
  const totalSent = applications.length;
  const totalOffers = applications.filter(
    (app) => app.status === "Offer",
  ).length;
  const totalRejected = applications.filter(
    (app) => app.status === "Not Selected",
  ).length;

  const daysLooking = getDaysSince(SEARCH_START);
  const daysUnemployed = getDaysSince(UNEMPLOYMENT_START);

  const stats = [
    { label: "Total Applications", value: isLoading ? "—" : totalSent },
    { label: "Offers Received", value: isLoading ? "—" : totalOffers },
    { label: "Rejections", value: isLoading ? "—" : totalRejected },
    {
      label: "Days Looking",
      value: daysLooking,
      note: `Since ${formatDate(SEARCH_START)}`,
    },
    {
      label: "Days Unemployed",
      value: daysUnemployed,
      note: `Since ${formatDate(UNEMPLOYMENT_START)}`,
    },
  ];

  return (
    <section className="grid grid-cols-3 gap-6 lg:grid-cols-5">
      {stats.map((stat) => (
        <StatCard key={stat.label} stat={stat} />
      ))}
    </section>
  );
};

export default Stats;
