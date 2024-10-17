export type TaskList = {
  task_id: number
  trx_code: string
  location_id: number
  departement_id: number
  department_name: string
  project_id: number
  mr_group_task_id: number
  mr_group_sub_id: number
  task_status: number
  subject: string
  priority: number
  date_start: string
  date_end: string
  owner_task_id: number
  owner_name: string
  description: string
  is_deleted: true
  company_code: string
  progress: number
  candel: 0 | 1
}
