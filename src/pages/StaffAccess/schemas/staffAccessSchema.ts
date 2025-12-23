import * as yup from "yup"

export const staffAccessSchema = yup.object().shape({
    payroll_employee_access_id: yup.string().label("Access").optional().nullable(),
    payroll_role_id: yup.string().label("Role").required(),
    employee_id: yup.string().label("Employee").required(),
})


export type StaffAccessFormType = yup.InferType<typeof staffAccessSchema>


