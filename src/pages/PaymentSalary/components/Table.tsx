import { Button, Checkbox } from "@/components"
import { PayrollRow } from "@/pages/Salary/Transaction/types/SalaryTypes"
import { convertNumber } from "@/utils"
import { Link } from "react-router-dom"
import { useSelectedSalaryRows } from "../store/useSelectedSalaryRows"
import moment from "moment"

export function Table({
    row,
    rowIndex,
    income,
    deduction,
    salaryId,
}: {
    row: PayrollRow
    rowIndex: number
    income: string[]
    deduction: string[]
    salaryId?: number
}) {

    const { selectedRows, toggleRow } = useSelectedSalaryRows()
    const getAmount = (row: any, col: string) => Number(row?.[col]?.amount ?? 0)

    return (
        <tr key={`${row.employee_id}-${rowIndex}`}>
            <td
                className="sticky left-0 bg-white z-20"
                style={{ width: 60 }}
            >
                {rowIndex + 1}
            </td>
            <td
                className="sticky left-[50px] bg-white z-20"
                style={{ width: 100 }}
            >
                {row.employee_code}
            </td>
            <td
                className="sticky left-[150px] z-20 bg-white"
                style={{ width: 170 }}
            >
                {row.employee_name}
            </td>
            <td className="left-[250px]">{row.department_name ?? "-"}</td>
            <td>{row.job_position_name ?? "-"}</td>
            <td>{row.payroll_period_name}</td>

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
                {row.date_payment !== null ? (
                    <Checkbox
                        checked={true}
                    />
                ) : (
                    <Checkbox
                        disabled={row.date_payment !== null}
                        value={
                            row.date_payment !== null ||
                            selectedRows.some((r) => r.employee_id === row.employee_id)
                        }
                        onChange={(e) =>
                            toggleRow(row, e.target.checked)
                        }
                    />
                )}
            </td>
            <td>
                {row.date_payment !== null ? (
                    <div>{row?.date_payment ? moment(new Date(row?.date_payment)).format("DD/MM/YYYY") : "-"}</div> 
                ) : row.create_at !== null ? (
                    <Button color="primary" disabled>
                        PAYMENT
                    </Button>
                ) : (
                    <Link to={`/transaction/payment-salary/${salaryId}/${row.employee_id}`}>
                        <Button color="primary">
                            PAYMENT
                        </Button>
                    </Link>
                )}
            </td>

        </tr>
    )
}