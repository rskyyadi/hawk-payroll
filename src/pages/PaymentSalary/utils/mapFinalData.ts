import { PaymentSalaryFormType } from "../schemas/paymentSalarySchema"

export const mapFinalData = (data: PaymentSalaryFormType) => {

    const totalIncome = data?.details?.filter(item => item.payroll_type === '1').reduce((prev, curr) => prev + Number(curr.amount_component), 0)
    const totalDeduction = data?.details?.filter(item => item.payroll_type === '2').reduce((prev, curr) => prev + Number(curr.amount_component), 0)
    const paymentSalary = Number(totalIncome) - Number(totalDeduction)

    return {
        header: {
            payroll_create_salary_id: Number(data.payroll_create_salary_id),
            employee_id: Number(data.employee_id),
            transaction_date: data.transaction_date,
            trx_code: data.trx_code,
            location_id: Number(data.location_id),
            coa_payroll_id: Number(data.coa_payroll_id),
            amount_salary: paymentSalary
        },
        details: data.details?.filter(item => item.amount_component > 0).map(item => ({
            payroll_create_salary_id: Number(item.payroll_create_salary_id),
            employee_id: Number(item.employee_id),
            payroll_component_id: Number(item.payroll_component_id),
            payroll_type: Number(item.payroll_type),
            coa_component_id: Number( item.coa_component_id),
            project_id: Number(item.project_id),
            memo: item.memo,
            amount_component: item.amount_component,
            divisi_id: Number(item.divisi_id),
            department_id: Number(item.department_id),
            job_position_id: Number(item.job_position_id),
            payroll_periode_id: Number(item.payroll_periode_id),
        }))
    }
}