export type DetailTaskAction = {
  task_action_id: number
  task_id: number
  trx_code: string
  date_start: string
  date_end: string
  action_task_id: number
  assign_to_id: number
  assign_to_name: string
  description: string
  create_at: string
  create_by: number
  create_by_name: string
  update_at: string | null
  update_by: number | null
  update_by_name: string | null
  is_deleted: boolean
  company_code: string
  status: number
  task_action_files: TaskActionFile[]
}

export type TaskActionFile = {
  task_action_file_id: number
  task_action_id: number
  path: string
  file_name: string
}
