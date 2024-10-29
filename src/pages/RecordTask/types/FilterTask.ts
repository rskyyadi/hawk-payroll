import { PaginationData } from "@/components/navigations/PaginationData"

export type FilterTask = PaginationData & {
  task_status?: string
  priority?: string
  location_id?: string
  employee_id?: string
}
