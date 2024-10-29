export type TokenData = {
  user_id: number
  sub: string
  employee_name: string
  location_name: string
  location_id: number | null
  subdomain: string
  company_code: string
  company_name: string
  job_position?: {
    job_position_name: string
  }
}
