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
   * SAVE PAYLOAD TYPES
   * ======================================================= */
  
  export interface PayrollCreateSalaryDetail {
    employee_id: number;
    payroll_component_id: number;
    payroll_type: number;
    payroll_periode_id: number;
    periode_start: string;
    periode_end: string;
    department_id: number | null;
    job_position_id: number | null;
    amount: number;
  }
  
  export interface PayrollCreateSalaryPayload {
    transaction_date: string;
    trx_code: string;
    payroll_periode_id: number;
    periode_start: string;
    periode_end: string;
    payroll_create_salary_detail: PayrollCreateSalaryDetail[];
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
      "amount" in value
    );
  };
  
  /* =========================================================
   * UPDATE AMOUNT (FOR TABLE EDIT)
   * ======================================================= */
  
  export const updatePayrollAmount = (
    prev: PayrollResponse,
    rowIndex: number,
    key: string,
    value: number
  ): PayrollResponse => {
    const rows = [...prev.rows];
    const cell = rows[rowIndex][key];
  
    if (!isPayrollComponentValue(cell)) return prev;
  
    rows[rowIndex] = {
      ...rows[rowIndex],
      [key]: {
        ...cell,
        amount: Number(value) || 0, // empty → 0
      },
    };
  
    return {
      ...prev,
      rows,
    };
  };
  
  /* =========================================================
   * BUILD SAVE PAYLOAD
   * ======================================================= */
  
  export const buildCreateSalaryPayload = ({
    payload,
    payrollPeriodId,
    periodeStart,
    periodeEnd,
    transactionDate,
    trxCode,
  }: {
    payload: PayrollResponse;
    payrollPeriodId: number;
    periodeStart: string;
    periodeEnd: string;
    transactionDate: string;
    trxCode: string;
  }): PayrollCreateSalaryPayload => {
    const details: PayrollCreateSalaryDetail[] = [];
  
    payload.rows.forEach((row) => {
      [...payload.columns.income, ...payload.columns.deduction].forEach(
        (key) => {
          const cell = row[key];
  
          if (!isPayrollComponentValue(cell)) return;
          if (!cell.payroll_component_id) return;
  
          details.push({
            employee_id: row.employee_id,
            payroll_component_id: cell.payroll_component_id,
            payroll_type: cell.payroll_type ?? 0,
            payroll_periode_id: payrollPeriodId,
            periode_start: periodeStart,
            periode_end: periodeEnd,
            department_id: row.department_id,
            job_position_id: row.job_position_id,
            amount: Number(cell.amount) || 0, 
          });
        }
      );
    });
  
    return {
      transaction_date: transactionDate,
      trx_code: trxCode,
      payroll_periode_id: payrollPeriodId,
      periode_start: periodeStart,
      periode_end: periodeEnd,
      payroll_create_salary_detail: details,
    };
  };
  