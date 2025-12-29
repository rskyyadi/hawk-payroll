export interface PaymentSalaryType {
    data_header: {
        employee_id: number
        employee_name: string
        location_id: number
        location_name: string
        trx_code: string
        divisi_id: number
        department_id: number
        payroll_periode_id: number
        job_position_id: number
        payroll_create_salary_id: number
    }[],
    component: {
        payroll_base_salary_id: number
        payroll_create_salary_id: number
        payroll_component_id: number
        payroll_component_name: string
        payroll_type: number
        coa_id: number
        coa_code: string
        coa_name: string
        amount: number
    }[]
}