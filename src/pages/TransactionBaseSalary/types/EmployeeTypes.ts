import * as yup from 'yup';
export interface EmployeeBaseSalaryList {
    employee_id: number
    employee_code: string
    employee_name: string
    job_position_id:number
    job_position_name:string
    department_id:number
    department_name:string
    amount?:number
    payroll_component_id?: number
    payroll_type?: number
    payroll_period_id?: number
    payroll_base_salary_id?: number
}

export interface BaseSalaryForm {
    baseSalaries: EmployeeBaseSalaryList[];
}

export const TransactionBaseSalarySchema = yup.object().shape({
    employee_id: yup.number().required(),
    job_position_id: yup.number().required(),
    department_id: yup.number().required(),
    amount: yup.number().required(),
    payroll_component_id: yup.number().required(),
    payroll_type:yup.number().required(),
    payroll_period_id:yup.number().required(),
    payroll_base_salary_id:yup.number().optional(),
});

export type ItemBaseSalaryForm = yup.InferType<typeof TransactionBaseSalarySchema>;