export interface ComponentSalaryList {
    payroll_component_id:number
    payroll_component_code:string
    payroll_component_name:string
    payroll_period_id:number
    payroll_periode_name:number
    payroll_type:number
    coa_id:number
    coa_code:string
    coa_name:string
    description:string
    company_code:string
}


export interface ComponentSalaryForm {
    payroll_component_id?:number
    payroll_component_code:string
    payroll_component_name:string
    payroll_period_id:number
    payroll_type:number
    coa_id:number
    description:string
}