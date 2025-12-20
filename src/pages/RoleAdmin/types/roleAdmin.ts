export interface RoleAdminList {
    payroll_role_id:number
    payroll_role_name:string
    description: string
}

export interface RoleAdminForm {
    payroll_role_id?:number
    payroll_role_name:string
    description: string
}