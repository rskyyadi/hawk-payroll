import * as yup from "yup"

export const fiturAccessSchema = yup.object().shape({
    role_fitur_id: yup.string().label("Role Fitur").optional().nullable(),
    payroll_role_id: yup.string().label("Payroll Role").required(),
    payroll_fitur_id: yup.string().label("Fitur").required(),
})


export type FiturAccessFormType = yup.InferType<typeof fiturAccessSchema>


