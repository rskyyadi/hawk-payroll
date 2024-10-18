import { TaskList } from "../types"
import { TASK_PRIORITY, TASK_STATUS } from "../vars"

type CardTaskActivitiesProps = {
  data: TaskList
}

export const CardTaskActivities = ({ data }: CardTaskActivitiesProps) => {
  const bgColor =
    data.task_status === 1
      ? "bg-notstarted"
      : data.task_status === 2
        ? "bg-inprogress"
        : data.task_status === 3
          ? "bg-completed"
          : "bg-cancelled"

  return (
    <div className={`${bgColor} my-1 p-2 rounded mx-1`}>
      <small>Priority</small>
      <h6 className="font-bold mb-1">{TASK_PRIORITY[data.priority]}</h6>

      <small>Subject</small>
      <h1 className="font-bold uppercase mb-1">{data.subject}</h1>

      <small>Status</small>
      <h3 className="font-bold">{TASK_STATUS[data.task_status]}</h3>
    </div>
  )
}