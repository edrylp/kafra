export const INITIAL_VALUES = {
  companyName: "",
  position: "",
  status: "",
  dateApplied: "",
  source: "",
  jobLink: "",
  hasCoverLetter: false,
  applicationMethod: "",
  notes: "",
};

export const toFormValues = (data = {}) => ({
  companyName: data.companyName ?? "",
  position: data.position ?? "",
  status: data.status ?? "",
  dateApplied: data.dateApplied ?? "",
  source: data.source ?? "",
  jobLink: data.jobLink ?? "",
  hasCoverLetter: Boolean(data.hasCoverLetter),
  applicationMethod: data.applicationMethod ?? "",
  notes: data.notes ?? "",
});
