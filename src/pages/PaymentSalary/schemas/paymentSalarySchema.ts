import * as yup from "yup"

export const PaymentSalarySchema = yup.object().shape({
    payroll_create_salary_id: yup.string().optional(),
    employee_id: yup.string().optional(),
    transaction_date: yup.string().label("Transaction Date").required(),
    trx_code: yup.string().label("Transaction Code").required(),
    location_id: yup.string().label("Location").required(),
    coa_payroll_id: yup.string().label("Account").required(),
    payment_salary: yup.string().optional(),
    employee_name: yup.string().optional(),
    location_name: yup.string().optional(),
    salary_code: yup.string().optional(),
    balance: yup.number().optional(),

    details: yup.array().of(
        yup.object().shape({
            payroll_create_salary_id: yup.string().optional(),
            employee_id: yup.string().optional(),
            payroll_component_id: yup.string().label("Component").required(),
            payroll_type: yup.string().label("Type Component").required(),
            coa_component_id: yup.string().label("Account Component").required(),
            project_id: yup.string().label("Project").required(),
            memo: yup.string().label("Memo").optional(),
            amount_component: yup.number().label("Amount").required(),
            divisi_id: yup.string().label("Divisi").optional(),
            department_id: yup.string().label("Divisi").optional(),
            job_position_id: yup.string().label("Job Position").optional(),
            payroll_periode_id: yup.string().optional(),
            payroll_component_name: yup.string().optional(),
            coa_code: yup.string().optional(),
            coa_name: yup.string().optional()
        })
    )
})


export type PaymentSalaryFormType = yup.InferType<typeof PaymentSalarySchema> 