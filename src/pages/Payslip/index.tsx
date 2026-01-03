import { BaseTable, Card, Checkbox, HeaderMenu, Loading } from "@/components";
import { useEffect, useState } from "react";
import { BaseSalaryParams } from "../BaseSalary/types";
import { Filter, PrintAll, Table } from "./components";
import { useListPaySlip } from "./hooks/useListPaySlip";
import { convertNumber, useCompany } from "@/utils";
import { useCompanyStore } from "./store/paySlipStore";


export default function Payslip() {

    // store
    const { setCompany } = useCompanyStore()

    // state
    const [filter, setFilter] = useState<BaseSalaryParams>({
        department_id: null,
        divisi_id: null,
        payroll_period_id: null,
        payroll_create_salary_id: null
    })
    const [checkedRows, setCheckedRows] = useState<Record<number, boolean>>({})

    // hooks
    const { data, isLoading, refetch } = useListPaySlip({
        payroll_create_salary_id: Number(filter.payroll_create_salary_id),
        department_id: Number(filter.department_id),
        divisi_id: Number(filter.divisi_id),
        periode_id: Number(filter.payroll_period_id)
    })
    const { income, deduction } = data.columns;
    const { data: company, isLoading: isLoadingCompany } = useCompany()

    const allChecked = data.rows.length > 0 && data.rows.every((row) => checkedRows[row.payroll_payment_salary_id])

    // functions
    const getAmount = (row: any, col: string) => Number(row?.[col]?.amount ?? 0)

    // vars
    const incomeTotals = income.map((col) => data.rows.reduce((sum, row) => sum + getAmount(row, col), 0))
    const deductionTotals = deduction.map((col) => data.rows.reduce((sum, row) => sum + getAmount(row, col), 0))
    const totalBalance = incomeTotals.reduce((a, b) => a + b, 0) - deductionTotals.reduce((a, b) => a + b, 0)


    useEffect(() => {
        if (company && !isLoadingCompany) {
            setCompany(company)
        }

    }, [company, setCompany, isLoadingCompany])


    return (
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="TRANSACTION | PAYSLIP" />


            <section className="mb-2">
                <Card>
                    <Card.Body>
                        <Filter
                            filter={filter}
                            setFilter={setFilter}
                        />

                        <div className="mt-5 overflow-x-auto border border-gray">
                            <BaseTable className="!border-spacing-0">
                                <thead className="!bg-black !text-white text-center">
                                    <tr>
                                        <th
                                            rowSpan={2}
                                            style={{ width: 60 }}
                                        >
                                            NO
                                        </th>
                                        <th
                                            rowSpan={2}
                                            style={{ width: 100 }}
                                        >
                                            PAYMENT SALARY  ID
                                        </th>
                                        <th
                                            rowSpan={2}
                                        >
                                            DATE
                                        </th>
                                        <th
                                            rowSpan={2}
                                        >
                                            CODE
                                        </th>
                                        <th
                                            rowSpan={2}
                                            style={{ width: 170 }}
                                        >
                                            EMPLOYEE
                                        </th>
                                        <th rowSpan={2} >DIVISI</th>
                                        <th rowSpan={2}>DEPARTEMEN</th>
                                        <th rowSpan={2} >POSITION</th>

                                        {/* INCOME */}
                                        {income.length > 0 && (
                                            <th
                                                colSpan={income.length}
                                            >
                                                INCOME
                                            </th>
                                        )}

                                        {/* DEDUCTION */}
                                        {deduction.length > 0 && (
                                            <th
                                                colSpan={deduction.length}
                                            >
                                                DEDUCTION
                                            </th>
                                        )}

                                        <th rowSpan={2}>
                                            BALANCE
                                        </th>
                                        <th rowSpan={2}>
                                            <Checkbox
                                                value={allChecked}
                                                onChange={(e) => {
                                                    const checked = e.target.checked
                                                    const newState: Record<number, boolean> = {}

                                                    data.rows.forEach((row) => {
                                                        newState[row.payroll_payment_salary_id] = checked
                                                    })

                                                    setCheckedRows(newState)
                                                }}
                                            />
                                        </th>
                                        <th rowSpan={2}>
                                            ACTION
                                        </th>
                                    </tr>

                                    <tr>
                                        {income.map((col) => (
                                            <th
                                                key={`income-${col}`}
                                                className="whitespace-nowrap"
                                            >
                                                {col}
                                            </th>
                                        ))}

                                        {deduction.map((col) => (
                                            <th
                                                key={`deduction-${col}`}
                                                className="whitespace-nowrap"
                                            >
                                                {col}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan={11} className="text-center">
                                                <Loading loading={isLoading} />
                                            </td>
                                        </tr>
                                    ) : data.rows.length === 0 ? (
                                        <tr>
                                            <td colSpan={11} className="text-center">
                                                No Data Available, please select the period
                                            </td>
                                        </tr>
                                    ) : (
                                        data.rows.map((row, rowIndex) => {
                                            return (
                                                <Table
                                                    deduction={deduction}
                                                    income={income}
                                                    row={row}
                                                    rowIndex={rowIndex}
                                                    checkedRows={checkedRows}
                                                    setCheckedRows={setCheckedRows}
                                                    refetch={refetch}
                                                />
                                            )
                                        })
                                    )}
                                </tbody>

                                <tfoot>
                                    <tr className="font-bold text-lg">
                                        <th colSpan={8} className="text-right border border-white"></th>

                                        {/* TOTAL INCOME */}
                                        {incomeTotals.map((total, i) => (
                                            <th
                                                key={`income-total-${i}`}
                                                className="text-right"
                                            >
                                                {total !== 0 ? convertNumber(total).intoCurrency : "0"}
                                            </th>
                                        ))}

                                        {/* TOTAL DEDUCTION */}
                                        {deductionTotals.map((total, i) => (
                                            <th
                                                key={`deduction-total-${i}`}
                                                className="text-right "
                                            >
                                                {total !== 0 ? convertNumber(total).intoCurrency : "0"}
                                            </th>
                                        ))}

                                        {/* TOTAL BALANCE */}
                                        <th className="text-right">
                                            {totalBalance !== 0 && convertNumber(totalBalance).intoCurrency}
                                        </th>
                                        <th></th>
                                        <th></th>
                                    </tr>
                                </tfoot>
                            </BaseTable>
                        </div>

                        <div className="flex justify-end mt-5">
                            <div className="flex gap-2">
                                <PrintAll
                                    checkedRows={checkedRows}
                                />
                            </div>
                        </div>

                    </Card.Body>
                </Card>
            </section>

        </section >
    )
}