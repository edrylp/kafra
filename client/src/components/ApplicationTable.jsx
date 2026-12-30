import Button from "./Button";
import StatusBadge from "./StatusBadge";
import { formatDate } from "../utils/dates";

const ViewAction = ({ app, size }) => (
  <Button
    to={`/applications/${app._id}`}
    variant="ghost"
    size={size}
    aria-label={`View ${app.companyName} application`}
    className="rounded-lg border border-rule hover:border-slate-500 hover:bg-hover"
  >
    View
  </Button>
);

const ApplicationTable = ({ applications }) => (
  <>
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full border-collapse text-left font-jakarta text-sm">
        <thead>
          <tr className="border-b border-rule text-muted ">
            <th scope="col" className="py-3 pr-4 font-medium">
              Company
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Position
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Status
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Date applied
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Source
            </th>
            <th scope="col" className="py-3 pl-4 text-right font-medium">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">
          {applications.map((app) => (
            <tr
              key={app._id}
              className="transition-colors hover:bg-hover/70"
            >
              <td className="py-4 pr-4 font-medium">
                {app.companyName}
              </td>
              <td className="px-4 py-4 text-slate-300">{app.position}</td>
              <td className="px-4 py-4">
                <StatusBadge status={app.status} />
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-muted">
                {formatDate(app.dateApplied)}
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-muted">
                {app.source}
              </td>
              <td className="py-4 pl-4 text-right">
                <ViewAction app={app} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Mobile View */}
    <ul className="divide-y divide-rule border-y border-rule md:hidden">
      {applications.map((app) => (
        <li key={app._id} className="space-y-3 py-4 font-jakarta text-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-medium">{app.companyName}</p>
              <p className="mt-0.5 text-slate-300">{app.position}</p>
            </div>
            <StatusBadge status={app.status} size="sm" />
          </div>
          <div className="flex items-end justify-between gap-3 text-xs text-muted">
            <span>
              {formatDate(app.dateApplied)} via {app.applicationMethod}
            </span>
            <ViewAction app={app} size="sm" />
          </div>
        </li>
      ))}
    </ul>
  </>
);

export default ApplicationTable;
