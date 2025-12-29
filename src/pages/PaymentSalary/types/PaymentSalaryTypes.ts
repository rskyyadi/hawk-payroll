export interface MasterSalaryType{
    payroll_create_salary_id: number,
    transaction_date: string,
    trx_code: string,
    payroll_periode_id: number,
    payroll_periode_name: string,
    periode_start: string,
    periode_end: string,
    approve_status: number,
    approve_date: string,
    create_at: string,
    create_by: number
}

export interface PayrollComponentValue {
    payroll_base_salary_id: number | null
    payroll_component_id: number | null
    payroll_type: number | null // 1 = income, 2 = deduction
    amount: number
}

export interface PayrollRow {
    employee_id: number
    employee_code: string
    employee_name: string
  
    department_id: number | null
    department_name: string | null
  
    divisi_id: number | null
    divisi_name: string | null
  
    job_position_id: number | null
    job_position_name: string | null
  
    payroll_period_id: number
    payroll_period_name: string
  
    approve_status: number
    approve_date: string | null
  
    ref_payment: string | null
    date_payment: string | null
  
    Total: number
  
    //dynamic payroll components (income & deduction)
    [componentName: string]:
    | PayrollComponentValue
    | number
    | string
    | null
    | undefined
}

export interface PayrollColumns {
    income: string[]
    deduction: string[]
}

export interface PayrollResponsePayload {
    columns: PayrollColumns
    rows: PayrollRow[]
}

export interface PayrollApiResponse {
    payload: PayrollResponsePayload
}

  
  
  