import { PaymentSalaryFormType } from "../schemas/paymentSalarySchema"

export const mapFinalData = (data: PaymentSalaryFormType) => {

    const totalIncome = data?.details?.filter(item => item.payroll_type === '1').reduce((prev, curr) => prev + Number(curr.amount_component), 0)
    const totalDeduction = data?.details?.filter(item => item.payroll_type === '2').reduce((prev, curr) => prev + Number(curr.amount_component), 0)
    const paymentSalary = Number(totalIncome) - Number(totalDeduction)

    return {
        header: {
            payroll_create_salary_id: data.payroll_create_salary_id,
            employee_id: data.employee_id,
            transaction_date: data.transaction_date,
            trx_code: data.trx_code,
            location_id: data.location_id,
            coa_payroll_id: data.coa_payroll_id,
            payment_salary: paymentSalary
        },
        details: data.details?.map(item => ({
            payroll_create_salary_id: item.payroll_create_salary_id,
            employee_id: item.employee_id,
            payroll_component_id: item.payroll_component_id,
            payroll_type: item.payroll_type,
            coa_component_id: item.coa_component_id,
            project_id: item.project_id,
            memo: item.memo,
            amount_component: item.amount_component,
            divisi_id: item.divisi_id,
            department_id: item.department_id,
            job_position_id: item.job_position_id,
            payroll_periode_id: item.payroll_periode_id,
        }))
    }
}