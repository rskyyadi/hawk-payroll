export interface FeatureList {
    payroll_fitur_id:number
    payroll_fitur_name:string
    payroll_fitur_code:string
    description: string
}

export interface FeatureForm {
    payroll_fitur_id?:number
    payroll_fitur_code:string
    payroll_fitur_name:string
    description: string
}