import {
    PayrollResponse,
    PayrollRow,
    isPayrollComponentValue,
} from "@/pages/Salary/Transaction/types/SalaryTypes"

export const mapSelectedData = ({
    data,
    payroll_create_salary_id,
    transaction_date,
    trx_code,
    location_id,
    coa_payroll_id,
}: {
    data: PayrollResponse
    payroll_create_salary_id: number
    transaction_date: string // YYYY-MM-DD
    trx_code: string
    location_id: number
    coa_payroll_id: number
}) => {
    const { income, deduction } = data.columns

    const isValidComponentId = (value: unknown): boolean => {
        if (value === null || value === undefined) return false
        const str = String(value).trim()
        return str !== "" && str !== "0"
    }


    return data.rows.map((row: PayrollRow) => {
        // =========================
        // TOTAL PAYMENT PER EMP
        // =========================
        const totalIncome = income.reduce((sum, col) => {
            const cell = row[col]
            return isPayrollComponentValue(cell)
                ? sum + Number(cell.amount ?? 0)
                : sum
        }, 0)

        const totalDeduction = deduction.reduce((sum, col) => {
            const cell = row[col]
            return isPayrollComponentValue(cell)
                ? sum + Number(cell.amount ?? 0)
                : sum
        }, 0)

        const amount_salary = totalIncome - totalDeduction

        // =========================
        // DETAILS
        // =========================
        const details = [
            ...income.map((col) => {
                const cell = row[col]
                if (!isPayrollComponentValue(cell)) return null
                if (!isValidComponentId(cell.payroll_component_id)) return null

                return {
                    payroll_create_salary_id,
                    employee_id: row.employee_id,
                    payroll_component_id: cell.payroll_component_id,
                    payroll_type: 1,
                    coa_component_id: cell.coa_component_id,
                    project_id: 0,
                    memo: "",
                    amount_component: Number(cell.amount ?? 0),
                    divisi_id: (row as any).divisi_id ?? null,
                    department_id: row.department_id ?? null,
                    job_position_id: row.job_position_id ?? null,
                    payroll_periode_id: row.payroll_period_id,
                }
            }),

            ...deduction.map((col) => {
                const cell = row[col]
                if (!isPayrollComponentValue(cell)) return null
                if (!isValidComponentId(cell.payroll_component_id)) return null

                return {
                    payroll_create_salary_id,
                    employee_id: row.employee_id,
                    payroll_component_id: cell.payroll_component_id,
                    payroll_type: 2,
                    coa_component_id: cell.coa_component_id,
                    project_id: 0,
                    memo: "",
                    amount_component: Number(cell.amount ?? 0),
                    divisi_id: (row as any).divisi_id ?? null,
                    department_id: row.department_id ?? null,
                    job_position_id: row.job_position_id ?? null,
                    payroll_periode_id: row.payroll_period_id,
                }
            }),
        ].filter(Boolean)

        // =========================
        // HEADER
        // =========================
        return {
            header: {
                payroll_create_salary_id,
                employee_id: row.employee_id,
                transaction_date,
                trx_code,
                location_id,
                coa_payroll_id,
                amount_salary,
            },
            details,
        }
    })
}
