export enum TASK_STATUS {
  PLANNED = 1,
  "IN PROGRESS",
  "UNDER REVIEW",
  "COMPLETED",
  "ON HOLD"
}

export const TASK_STATUS_DROPDOWN = Object.values(TASK_STATUS)
  .filter((item) => typeof item === "number")
  .map((item) => ({
    value: (item as unknown as number).toString(),
    label: TASK_STATUS[item as number]
  }))
  .concat([
    {
      value: "0",
      label: "All"
    }
  ])
