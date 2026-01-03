import { PayrollColumns } from "@/pages/Salary/Transaction/types/SalaryTypes";

export interface PaySlipRowType {
    payroll_payment_salary_detail_id: number;
    trx_code: string;
    transaction_date: string;
    employee_id: number;
    employee_code: string;
    employee_name: string;
    divisi_name: string;
    department_name: string;
    payroll_period_name: string;
    job_position_name: string;
    payroll_period_id: number;
    payroll_payment_salary_id: number;
    approve_status: number;
}

export interface PaySlipType {
    columns: PayrollColumns;
    rows: PaySlipRowType[];
}


export interface ViewDataPaymentType {
    data_header: {
        employee_code: string,
        employee_name: string,
        transaction_date: string,
        department_name: string,
        job_position_name: string
        trx_code: string
        payroll_payment_salary_id: number
    }[],
    data_detail: {
        payroll_payment_salary_detail_id: number,
        payroll_component_code: string,
        payroll_component_name: string,
        payroll_type: number,
        amount_component: number
    }[]
}