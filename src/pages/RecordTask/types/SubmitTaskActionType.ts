export type SubmitTaskActionType = {
  task_action_id?: number
  action_task_id: number
  task_id: number
  trx_code: string
  date_start: string
  date_end: string
  assign_to_id: number
  description: string
  status: number
  imgPath?: { path: string; name: string }[]
}
