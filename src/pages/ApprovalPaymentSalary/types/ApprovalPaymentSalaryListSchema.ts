export type SalaryValue = {
  payroll_base_salary_id?: number
  amount: number
  payroll_type: number
  payroll_component_id: number
}

export type ApprovalPaymentSalaryListSchema = {
  columns: {
    income: string[]
    deduction: string[]
  }
  rows: ({
    payroll_payment_salary_id: number
    approve_status: number
    employee_id: number
    trx_code: string
    transaction_date: string
    employee_code: string
    employee_name: string
    department_id?: number
    department_name?: string
    job_position_id?: number
    job_position_name?: string
    payroll_period_id: number
    payroll_period_name: string
    Total: number
    isActiveCheckbox: boolean
  } & Record<string, SalaryValue>)[]
}
