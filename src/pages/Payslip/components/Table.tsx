import { Checkbox } from "@/components"
import { APPROVAL, convertNumber } from "@/utils"
import { PaySlipRowType } from "../types/PayslipType"
import moment from "moment"
import { View } from "./View"
import { Delete } from "./Delete"

export function Table({
    row,
    rowIndex,
    income,
    deduction,
    checkedRows,
    setCheckedRows,
    refetch
}: {
    row: PaySlipRowType
    rowIndex: number
    income: string[]
    deduction: string[]
    checkedRows?: Record<number, boolean>
    setCheckedRows?: (checkedRows: Record<number, boolean>) => void
    refetch?: () => void
}) {

    const getAmount = (row: any, col: string) => Number(row?.[col]?.amount ?? 0)

    return (
        <tr key={`${row.employee_id}-${rowIndex}`}>
            <td
                style={{ width: 60 }}
            >
                {rowIndex + 1}
            </td>
            <td
                style={{ width: 100 }}
            >
                {row.trx_code}
            </td>
            <td
            >
                {moment(row.transaction_date).format("DD/MM/YYYY")}
            </td>
            <td
            >
                {row.employee_code}
            </td>
            <td
                style={{ width: 170 }}
            >
                {row.employee_name}
            </td>
            <td>{row.divisi_name ?? "-"}</td>
            <td className="left-[250px]">{row.department_name ?? "-"}</td>
            <td>{row.job_position_name}</td>

            {/* INCOME */}
            {income.map((col) => {
                const amount = getAmount(row, col)

                return (
                    <td key={`income-${col}`} className="text-right">
                        {amount !== 0 ? convertNumber(amount).intoCurrency : "-"}
                    </td>
                )
            })}

            {/* DEDUCTION */}
            {deduction.map((col) => {
                const amount = getAmount(row, col)

                return (
                    <td key={`deduction-${col}`} className="text-right">
                        {amount !== 0 ? convertNumber(amount).intoCurrency : "-"}
                    </td>
                )
            })}

            <td className="text-right font-bold">
                {(() => {
                    const incomeTotal = income.reduce(
                        (sum, col) => sum + getAmount(row, col),
                        0
                    )

                    const deductionTotal = deduction.reduce(
                        (sum, col) => sum + getAmount(row, col),
                        0
                    )

                    const balance = incomeTotal - deductionTotal

                    return convertNumber(balance).intoCurrency
                })()}
            </td>
            <td>
                <Checkbox
                    value={checkedRows?.[row.payroll_payment_salary_id]}
                    onChange={(e) => {
                        const checked = e.target.checked
                        setCheckedRows?.({
                            ...checkedRows,
                            [row.payroll_payment_salary_id]: checked
                        })
                    }}
                />
            </td>
            <td>
                <div className="flex items-center gap-2">
                    <View
                        payroll_payment_salary_id={row.payroll_payment_salary_id}
                    />

                    {row.approve_status === APPROVAL.PENDING && (
                        <Delete
                            payroll_payment_salary_id={row.payroll_payment_salary_id}
                            employee_id={row.employee_id}
                            period_id={row.payroll_period_id}
                            refetch={refetch}
                        />
                    )}

                </div>
            </td>
        </tr>
    )
}