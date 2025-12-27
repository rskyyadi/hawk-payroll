import { BaseTable, Input, Label, Loading } from "@/components"
import { useListDetailSalary } from "../hooks/useListDetailSalary"
import { convertNumber } from "@/utils";
import moment from "moment";

export function DetailSalary(props: {
    payroll_create_salary_id: number
    periode_start: string
    periode_end: string
    trx_code: string
}) {
    const { payroll_create_salary_id, periode_start, periode_end, trx_code} = props

    const { data, isLoading } = useListDetailSalary({ payroll_create_salary_id })
    const { income, deduction } = data.columns;

    const getAmount = (row: any, col: string) =>
        Number(row?.[col]?.amount ?? 0)    

    return (
        <div>
            <div>
                <Label>SALARY ID</Label>
                <Input
                    value={`${trx_code} | ${moment(periode_start).format("DD/MM/YYYY")} - ${moment(periode_end).format("DD/MM/YYYY")}`}
                    className="w-[400px]"
                />
            </div>
            <div className="overflow-x-auto mt-[50px] border border-gray">
                <BaseTable className="!border-spacing-0">
                    <thead className="!bg-black !text-white text-center">
                        <tr>
                            <th
                                rowSpan={2}
                                className="border border-white sticky left-0 bg-black z-30  border border-white"
                                style={{ width: 60 }}
                            >
                                NO
                            </th>
                            <th
                                rowSpan={2}
                                className="border border-white sticky left-[50px] bg-black z-30  border border-white"
                                style={{ width: 100 }}
                            >
                                CODE
                            </th>
                            <th
                                rowSpan={2}
                                className="sticky left-[150px] z-30 bg-black text-white border border-white"
                                style={{ width: 170 }}
                            >
                                EMPLOYEE
                            </th>
                            <th rowSpan={2} className="border border-white left-[250px]">DEPARTEMEN</th>
                            <th rowSpan={2} className="border border-white">POSITION</th>
                            <th rowSpan={2} className="border border-white">PERIOD</th>

                            {/* INCOME */}
                            {income.length > 0 && (
                                <th
                                    colSpan={income.length}
                                    className="border border-white"
                                >
                                    INCOME
                                </th>
                            )}

                            {/* DEDUCTION */}
                            {deduction.length > 0 && (
                                <th
                                    colSpan={deduction.length}
                                    className="border border-white"
                                >
                                    DEDUCTION
                                </th>
                            )}

                            <th rowSpan={2} className="border border-white">
                                BALANCE
                            </th>
                        </tr>

                        <tr>
                            {/* Income columns */}
                            {income.map((col) => (
                                <th
                                    key={`income-${col}`}
                                    className="border border-white whitespace-nowrap"
                                >
                                    {col}
                                </th>
                            ))}

                            {/* Deduction columns */}
                            {deduction.map((col) => (
                                <th
                                    key={`deduction-${col}`}
                                    className="border border-white whitespace-nowrap"
                                >
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={9} className="text-center">
                                    <Loading loading={isLoading} />
                                </td>
                            </tr>
                        ) : data.rows.length === 0 ? (
                            <tr>
                                <td colSpan={9} className="text-center">
                                    No Data Available, please select the period
                                </td>
                            </tr>
                        ) : (
                            data.rows.map((row, rowIndex) => {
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
                                    </tr>
                                )
                            })
                        )}
                    </tbody>

                </BaseTable>

            </div>
        </div>
    )
}