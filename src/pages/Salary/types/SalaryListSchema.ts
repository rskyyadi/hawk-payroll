export type SalaryValue = {
  payroll_base_salary_id?: number
  amount: number
  payroll_type: number
  payroll_component_id: number
}

export type SalaryListSchema = {
  columns: {
    income: string[]
    deduction: string[]
  }
  rows: ({
    employee_id: number
    employee_code: string
    employee_name: string
    department_id?: number
    department_name?: string
    job_position_id?: number
    job_position_name?: string
    payroll_period_id: number
    payroll_period_name: string
    approve_status?: number
    Total: number
  } & Record<string, SalaryValue>)[]
}
