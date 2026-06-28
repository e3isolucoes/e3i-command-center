export type WorkstreamStatus = "capturing" | "structuring" | "validating" | "approved";

export type Workstream = {
  title: string;
  description: string;
  status: WorkstreamStatus;
  metric: string;
};

export type ExecutiveSignal = {
  label: string;
  value: string;
  detail: string;
};
