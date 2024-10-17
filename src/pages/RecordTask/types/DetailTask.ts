export type DetailTask = {
  task_id: number
  trx_code: string
  location_id: number
  location_name: string
  departement_id: number
  department_name: string
  project_id: number
  project_name: string
  mr_group_task_id: number
  mr_group_task_name: string
  mr_group_sub_id: number
  mr_group_sub_name: string
  task_status: number
  subject: string
  priority: number
  date_start: string
  date_end: string
  owner_task_id: number
  owner_name: string
  description: string
  create_at: string
  create_by: number
  update_at: string | null
  update_by: string | null
  is_deleted: boolean
  company_code: string
}