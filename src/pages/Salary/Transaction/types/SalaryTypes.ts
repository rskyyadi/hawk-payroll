export type BaseSalaryParams = {
    department_id?: number | null;
    job_position_id?: number | null;
    payroll_period_id?: number | null;
  };
  
  export interface PayrollComponentValue {
    payroll_base_salary_id: number | null;
    payroll_component_id: number | null;
    payroll_type: number | null;
    amount: number;
  }
  
  export interface PayrollColumns {
    income: string[];
    deduction: string[];
  }
  
  export interface PayrollRow {
    employee_id: number;
    employee_code: string;
    employee_name: string;
  
    department_id: number | null;
    department_name: string | null;
  
    job_position_id: number | null;
    job_position_name: string | null;
  
    payroll_period_id: number;
    payroll_period_name: string;

    date_payment?: string|null,
  
    Total: number;
  
    [componentName: string]:
      | PayrollComponentValue
      | number
      | string
      | null
      | undefined;
  }
  
  export interface PayrollResponse {
    columns: PayrollColumns;
    rows: PayrollRow[];
  }
  
  export interface PayrollApiResponse {
    status: string;
    responseStatus: number;
    message: string;
    payload: PayrollResponse;
    pagination_data: null;
  }
  
  /* =========================================================
   * TYPE GUARD
   * ======================================================= */
  
  export const isPayrollComponentValue = (
    value: unknown
  ): value is PayrollComponentValue => {
    return (
      typeof value === "object" &&
      value !== null &&
      "amount" in value &&
      "payroll_component_id" in value &&
      "payroll_type" in value
    );
  };
  
  