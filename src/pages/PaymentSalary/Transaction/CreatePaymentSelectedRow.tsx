import { useNavigate, useParams } from "react-router"
import { useSelectedSalaryRows } from "../store/useSelectedSalaryRows"
import { useGetSelectedSalary } from "../hooks/useGetSelectedSalary"
import { BaseTable, Button, Card, DateInput, HeaderMenu, Loading, NumberInput, Select } from "@/components"
import { convertNumber, useBalance, useCoacheque, useCoreApi } from "@/utils"
import { PayrollResponse, PayrollRow } from "@/pages/Salary/Transaction/types/SalaryTypes"
import { useEffect, useState } from "react"
import moment from "moment"
import { mapSelectedData } from "../utils/mapSelectedData"
import toast from "react-hot-toast"

export default function CreatePaymentSelectedRow() {

    // params
    const { payroll_create_salary_id } = useParams()
    const { selectedRows } = useSelectedSalaryRows()

    const listEmployeeId = selectedRows.map(row => row.employee_id)

    // Hooks
    const { data, loading } = useGetSelectedSalary({
        payroll_create_salary_id: Number(payroll_create_salary_id),
        employee_ids: listEmployeeId,
    })

    return (
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="TRANSACTION | PAYMENT SALARY" />

            <section className="mb-2">
                {loading
                    ? <Loading loading={loading} />
                    : <DataForm data={data!} />
                }
            </section>
        </section>
    )
}

function DataForm({
    data
}: {
    data: PayrollResponse
}) {
    const api = useCoreApi()
    const navigate = useNavigate()
    const { clear } = useSelectedSalaryRows()
    const { payroll_create_salary_id } = useParams()
    const [balance, setBalance] = useState<number>(0)
    const [selectedAccount, setSeletedAccount] = useState<string>("")
    const [disabled, setDisabled] = useState(true)
    const [selectedDate, setSelectedDate] = useState<string>(moment().format("YYYY-MM-DD"))
    const { income, deduction } = data.columns;

    const total_payment = data.rows.reduce((sum, row: any) => {
        const incomeTotal = income.reduce(
            (s, col) => s + Number(row[col]?.amount ?? 0),
            0
        )

        const deductionTotal = deduction.reduce(
            (s, col) => s + Number(row[col]?.amount ?? 0),
            0
        )

        return sum + (incomeTotal - deductionTotal)
    }, 0)

    const { refetch } = useBalance('/spendmoney/balance')

    // effect
    useEffect(() => {
        if (selectedAccount && selectedDate) {
            refetch(selectedAccount, selectedDate).then((value) => {
                setBalance(Number(value))
                setDisabled(Boolean(Number(value) < Number(total_payment)))
            })
        }

        // eslint-disable-next-line
    }, [selectedAccount, selectedDate])

    const onSubmit = async () => {
        if (!data) return

        const payload = mapSelectedData({
            data,
            payroll_create_salary_id: Number(payroll_create_salary_id),
            transaction_date: selectedDate,
            trx_code: "trx_code",
            location_id: 0,
            coa_payroll_id: Number(selectedAccount),
        })

        try {
            await toast.promise(
                api.post("/payroll-transaction-payment-salary", payload),
                {
                    loading: "Loading...",
                    success: (res) => res.data.message ?? "Success",
                    error: (err) =>
                        err.response?.data?.message ??
                        err.response?.message ??
                        "Failed",
                }
            )

            clear()
            navigate(-1)
        } catch (error) {
            console.error(error)
        }
    }


    return (
        <section>
            <Card>
                <Card.Body>
                    <div className="mt-3 gap-[200px]">
                        <div className="flex justify-between gap-[200px]">
                            <div className="flex-1">
                                <DateInput
                                    label="DATE"
                                    selected={moment(selectedDate, "YYYY-MM-DD").toDate()}
                                    dateFormat="dd/MM/yyyy"
                                    onChange={(date: Date) =>
                                        setSelectedDate(moment(date).format("YYYY-MM-DD"))
                                    }
                                />
                            </div>
                            <div className="flex-1">
                                {/* // <Input
                                //     label="LOCATION"
                                //     className="w-full"
                                //     value={""}
                                // /> */}
                            </div>

                        </div>

                        <div className="flex gap-[200px] w-full">
                            <div className="flex-1">
                                <AccountPayrol
                                    onSelectedAccount={(value) => setSeletedAccount(value)}
                                />
                            </div>
                            <div className="flex-1">
                                <NumberInput
                                    label="BALANCE"
                                    inputClass="w-full text-right text-lg"
                                    value={balance ?? 0}
                                    readOnly
                                />
                            </div>


                        </div>
                    </div>
                </Card.Body>
            </Card>


            <div className="mt-5 overflow-x-auto border border-gray p-3">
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

                        {data.rows.length === 0 ? (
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
                                    />
                                )
                            })
                        )}
                    </tbody>
                </BaseTable>
                <div className="flex w-full justify-end mt-5">
                    <div className="font-bold">Total Payment : {convertNumber(total_payment).intoCurrency}</div>
                </div>
                <div className="flex justify-end mt-[30px] mb-[30px]">
                    <Button color="primary"
                        className="min-w-[100px]"
                        type="button"
                        permission="ALL"
                        disabled={disabled}
                        onClick={onSubmit}
                    >
                        PAYMENT
                    </Button>
                </div>
            </div>

        </section>
    )
}

function AccountPayrol({
    onSelectedAccount
}: {
    onSelectedAccount: (value: string) => void
}) {

    const { data: dataCoacheque, isLoading: isLoadingCoacheque } = useCoacheque()

    return (

        <div>
            <Select
                label="ACCOUNT PAYROLL"
                className="w-full"
                options={dataCoacheque}
                // error={fieldState.error?.message}
                isLoading={isLoadingCoacheque}
                // value={dataCoacheque.find(item => item.value === field.value)}
                onChange={(option) => {
                    if (!option) return
                    onSelectedAccount(String(option.value))
                }}
            />
        </div>
    )
}

function Table({
    row,
    rowIndex,
    income,
    deduction,
}: {
    row: PayrollRow
    rowIndex: number
    income: string[]
    deduction: string[]
}) {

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

        </tr>
    )
}