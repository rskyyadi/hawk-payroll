import { BaseTable, Card, Checkbox, HeaderMenu, Loading, Select } from "@/components";
import { useDropdownSalaryId } from "@/hooks";
import { useListDetailSalary } from "@/pages/ApprovalSalary/hooks/useListDetailSalary";
import { useState } from "react";
import { Table } from "../components/Table";

export default function CreatePaymentSalary() {

    // state
    const [sallaryId, setSalaryId] = useState<string>('')
    const [checkedRows, setCheckedRows] = useState<Record<number, boolean>>({})

    // hooks
    const getDataSalaryId = useDropdownSalaryId()
    const { data, isLoading } = useListDetailSalary({ payroll_create_salary_id: Number(sallaryId) })
    const { income, deduction } = data.columns;

    const allChecked = data.rows.length > 0 && data.rows.every((row) => checkedRows[row.employee_id])

    return (
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="TRANSACTION | PAYMENT SALARY" />

            <section className="mb-2">
                <Card>
                    <Card.Body>
                        <div className="flex flex-col">
                            <Select
                                label="SALARY ID"
                                placeholder="Select department"
                                className="lg:w-[400px] md:w-full me-2"
                                width={true}
                                isLoading={getDataSalaryId?.loading}
                                options={getDataSalaryId?.data}
                                value={getDataSalaryId?.data?.find((item) => item?.value === sallaryId)}
                                onChange={(e) => setSalaryId(e?.value as string)}
                            />
                        </div>

                        <div className="mt-5 overflow-x-auto border border-gray">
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
                                        <th rowSpan={2} className="border border-white">
                                            <Checkbox
                                                value={allChecked}
                                                onChange={(e) => {
                                                    const checked = e.target.checked
                                                    const newState: Record<number, boolean> = {}

                                                    data.rows.forEach((row) => {
                                                        newState[row.employee_id] = checked
                                                    })

                                                    setCheckedRows(newState)
                                                }}
                                            />
                                        </th>
                                        <th rowSpan={2} className="border border-white">
                                            ACTION
                                        </th>
                                    </tr>

                                    <tr>
                                        {income.map((col) => (
                                            <th
                                                key={`income-${col}`}
                                                className="border border-white whitespace-nowrap"
                                            >
                                                {col}
                                            </th>
                                        ))}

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
                                                <Table
                                                    row={row}
                                                    rowIndex={rowIndex}
                                                    income={income}
                                                    deduction={deduction}
                                                    checkedRows={checkedRows}
                                                    setCheckedRows={setCheckedRows}
                                                    salaryId={Number(sallaryId)}
                                                />
                                            )
                                        })
                                    )}
                                </tbody>
                            </BaseTable>
                        </div>
                    </Card.Body>
                </Card>
            </section>
        </section>
    )
}