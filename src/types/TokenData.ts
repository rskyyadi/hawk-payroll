export type TokenData = {
  user_id: number
  employee_name: string
  location_name: string
  subdomain: string
  company_code: string
  company_name: string
  job_position?: {
    job_position_name: string
  }
}
