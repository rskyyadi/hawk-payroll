import { BaseTable, Button, Card, DateInput, HeaderMenu, Input, Loading, NumberInput, Select } from "@/components"
import moment from "moment"
import { useSalaryId } from "./utils/useSalaryId"
import { useGetListPeriodeSalary } from "@/pages/PeriodeSalary/utils"
import { useEffect, useState } from "react"
import {
    isPayrollComponentValue,
    PayrollResponse,
  } from "./types/SalaryTypes"
import { convertNumber, useCoreApi } from "@/utils"
import { useBaseSalary } from "./utils/useBaseSalary"
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form"
import toast from "react-hot-toast"
import { useNavigate } from "react-router"

export type CreateSalaryForm = {
    transaction_date: string
    trx_code: string
    payroll_periode_id: number
    periode_start: string
    periode_end: string
    payroll_create_salary_detail: {
        employee_id: number
        payroll_component_id: number | null
        payroll_type: number
        payroll_periode_id: number
        periode_start: string
        periode_end: string
        department_id: number | null
        job_position_id: number | null
        amount: number
        is_disabled?: boolean 
    }[]
  }

export const CreateSalary = () => {
    const api = useCoreApi()
    const navigate = useNavigate()
    const today = moment().format('YYYY-MM-DD')
    const {code:salaryID} = useSalaryId(today)
    const [selectedPeriod, setSelectedPeriod] = useState<number | undefined>();
    const initialPayload: PayrollResponse = {
        columns: {
          income: [],
          deduction: [],
        },
        rows: [],
      };
    const {loading:loadingPeriod, dropdown:dropdownPeriod} = useGetListPeriodeSalary()
    const {loading:loadingBaseSalary, payload} = useBaseSalary({
        payroll_period_id: selectedPeriod,
    })
    const { income, deduction } = payload.columns;
    const [dataBaseSalary, setDataBaseSalary] = useState<PayrollResponse>(initialPayload);
    
    useEffect(() => {
        setDataBaseSalary(payload);
    }, [payload]);


    const { control, handleSubmit, setValue } = useForm<CreateSalaryForm>({
        defaultValues: {
            transaction_date: today,
            trx_code: salaryID,
            payroll_periode_id: selectedPeriod,
            periode_start: today,
            periode_end: today,
            payroll_create_salary_detail: [],
        },
    })

    const { replace } = useFieldArray({
        control,
        name: "payroll_create_salary_detail",
    })

    useEffect(() => {
        if (salaryID) {
            setValue("trx_code", salaryID, {
            shouldDirty: false,
            shouldTouch: false,
            shouldValidate: false,
            })
        }
    }, [salaryID, setValue])

    //mapping data 
    useEffect(() => {
        if (!payload.rows.length || !selectedPeriod) return
    
        const details = payload.rows.flatMap((row) => {
            const incomeDetails = income.map((col) => {
                const cell = row[col]
            
                if (!isPayrollComponentValue(cell)) {
                    return {
                        employee_id: row.employee_id,
                        payroll_component_id: null,
                        payroll_type: 1,
                        payroll_periode_id: selectedPeriod,
                        periode_start: today,
                        periode_end: today,
                        department_id: row.department_id,
                        job_position_id: row.job_position_id,
                        amount: 0,
                        is_disabled: true,
                    }
                }
            
                return {
                    employee_id: row.employee_id,
                    payroll_component_id: cell.payroll_component_id,
                    payroll_type: 1,
                    payroll_periode_id: selectedPeriod,
                    periode_start: today,
                    periode_end: today,
                    department_id: row.department_id,
                    job_position_id: row.job_position_id,
                    amount: cell.amount ?? 0,
                    is_disabled: cell.payroll_component_id == null,
                }
            })
    
            const deductionDetails = deduction.map((col) => {
                const cell = row[col]
            
                if (!isPayrollComponentValue(cell)) {
                    return {
                        employee_id: row.employee_id,
                        payroll_component_id: null,
                        payroll_type: 2,
                        payroll_periode_id: selectedPeriod,
                        periode_start: today,
                        periode_end: today,
                        department_id: row.department_id,
                        job_position_id: row.job_position_id,
                        amount: 0,
                        is_disabled: true,
                    }
                }
            
                return {
                    employee_id: row.employee_id,
                    payroll_component_id: cell.payroll_component_id,
                    payroll_type: 2,
                    payroll_periode_id: selectedPeriod,
                    periode_start: today,
                    periode_end: today,
                    department_id: row.department_id,
                    job_position_id: row.job_position_id,
                    amount: cell.amount ?? 0,
                    is_disabled: cell.payroll_component_id == null,
                }
            })
    
            return [...incomeDetails, ...deductionDetails]
        })
    
        replace(details)
        //eslint-disable-next-line
    }, [payload, income, deduction, selectedPeriod])
    

    const onSubmit = async (form: CreateSalaryForm) => {
        const payload = {
            transaction_date: form.transaction_date,
            trx_code: form.trx_code,
            payroll_periode_id: form.payroll_periode_id,
            periode_start: form.periode_start,
            periode_end: form.periode_end,
            payroll_create_salary_detail: form.payroll_create_salary_detail
            .filter((d) => d.payroll_component_id !== null) 
            .map((d) => ({
                employee_id: d.employee_id,
                payroll_component_id: d.payroll_component_id!, 
                payroll_type: d.payroll_type,
                payroll_periode_id: form.payroll_periode_id,
                periode_start: form.periode_start,
                periode_end: form.periode_end,
                department_id: d.department_id,
                job_position_id: d.job_position_id,
                amount: d.amount,
            })),
        }
        // console.log("READY TO SEND", payload)

        toast.promise(
            api.post("/payroll-transaction-create-salary/insert", payload),
            {
                loading: "Loading...",
                success: (res) => res.data.message,
                error: (err) => err.response.data.message ?? err.response.message
            }
        ).then(() => {
            navigate("/register/salary")
        }).catch((error) => {
            if (error instanceof Error) {
                toast.error(error.message);
            } else {
                toast.error("An unexpected error occurred");
            }
        }).finally()
        
       
    }

    const watchedDetails = useWatch({
        control,
        name: "payroll_create_salary_detail",
    })
    
    return(
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="TRANSACTION | CREATE SALARY"/>

            <Card>
                <Card.Body>
                    <div className="flex lg:grid-cols-2 gap-[30%] justify-between">
                        <div className="w-full">
                            <div className="flex-col items-center mt-3">
                                <div className="w-40 whitespace-nowrap font-bold">SALARY ID</div>
                                <div className="flex-1">
                                    <Controller
                                        name="trx_code"
                                        control={control}
                                        render={() => (
                                            <Input
                                                disabled={true}
                                                value={salaryID}
                                            />
                                        )}
                                    />
                                </div>
                            </div>

                            <div className="flex-col items-center mt-3">
                                <div className="w-40 whitespace-nowrap font-bold">PERIOD</div>
                                <div className="flex-1">
                                <Controller
                                    control={control}
                                    name="payroll_periode_id"
                                    render={({ field }) => (
                                        <Select
                                            className="grow"
                                            placeholder="Select Period"
                                            isLoading={loadingPeriod}
                                            options={dropdownPeriod ?? []}
                                            value={
                                                dropdownPeriod?.find(
                                                (item) => Number(item.value) === field.value
                                                ) ?? null
                                            }
                                            onChange={(e) => {
                                                const value = Number(e?.value)
                                                field.onChange(value)
                                                setSelectedPeriod(value)
                                            }}
                                        />
                                    )}
                                />
                                                                        
                                </div>
                            </div>


                        </div>

                        <div className="w-full items-end">
                            <div className="flex-col items-center mt-3">
                                <div className="w-40 whitespace-nowrap font-bold">DATE</div>
                                <div className="flex-1">
                                <Controller
                                    control={control}
                                    name="transaction_date"
                                    render={({ field }) => (
                                        <DateInput
                                        selected={moment(field.value).toDate()}
                                        onChange={(date:string) =>
                                            field.onChange(moment(date).format("YYYY-MM-DD"))
                                        }
                                        />
                                    )}
                                />
                                </div>
                            </div>

                            <div className="flex-col items-center mt-3">
                                <div className="w-40 whitespace-nowrap font-bold">DURATION</div>
                                <div className="flex gap-10 justify-between">
                                    <div className="w-full">
                                    <Controller
                                        control={control}
                                        name="periode_start"
                                        render={({ field }) => (
                                            <DateInput
                                                selected={moment(field.value).toDate()}
                                                onChange={(date:string) =>
                                                    field.onChange(moment(date).format("YYYY-MM-DD"))
                                                }
                                            />
                                        )}
                                    />
                                    </div>
                                   

                                    <div className="w-full">
                                        <Controller
                                            control={control}
                                            name="periode_end"
                                            render={({ field }) => (
                                                <DateInput
                                                    selected={moment(field.value).toDate()}
                                                    onChange={(date:string) =>
                                                        field.onChange(moment(date).format("YYYY-MM-DD"))
                                                    }
                                                />
                                            )}
                                        />
                                    </div>
                                </div>
                            </div>


                        </div>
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
                            {loadingBaseSalary ? ( 
                                <tr>
                                    <td colSpan={9} className="text-center">
                                        <Loading loading={loadingBaseSalary} />
                                    </td>
                                </tr>
                            ) : dataBaseSalary.rows.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="text-center">
                                        No Data Available, please select the period 
                                    </td>
                                </tr>
                            ) : (
                                dataBaseSalary.rows.map((row, rowIndex) => {
                                    return(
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
                                            {income.map((col, incomeColIndex) => {
                                                const totalComponent = income.length + deduction.length
                                                const baseIndex = rowIndex * totalComponent
                                                const fieldIndex = baseIndex + incomeColIndex

                                                return (
                                                    <td key={col} className="text-right">
                                                    <Controller
                                                        control={control}
                                                        name={`payroll_create_salary_detail.${fieldIndex}.amount`}
                                                        render={({ field }) => {
                                                            const isDisabled = watchedDetails?.[fieldIndex]?.is_disabled === true
                                                        
                                                            return (
                                                            <NumberInput
                                                                textRight
                                                                disabled={isDisabled}
                                                                value={field.value}
                                                                onValueChange={(e) =>
                                                                field.onChange(Number(e.value) || 0)
                                                                }
                                                            />
                                                            )
                                                        }}
                                                    />
                                                    </td>
                                                )
                                            })}

                                            {/* DEDUCTION */}
                                            {deduction.map((col, deductionColIndex) => {
                                                const totalComponent = income.length + deduction.length
                                                const baseIndex = rowIndex * totalComponent
                                                const fieldIndex =
                                                    baseIndex + income.length + deductionColIndex

                                                return (
                                                    <td key={col} className="text-right">
                                                    <Controller
                                                        control={control}
                                                        name={`payroll_create_salary_detail.${fieldIndex}.amount`}
                                                        render={({ field }) => {
                                                            const isDisabled = watchedDetails?.[fieldIndex]?.is_disabled === true
                                                        
                                                            return (
                                                            <NumberInput
                                                                textRight
                                                                disabled={isDisabled}
                                                                value={field.value}
                                                                onValueChange={(e) =>
                                                                field.onChange(Number(e.value) || 0)
                                                                }
                                                            />
                                                            )
                                                        }}
                                                    />
                                                    </td>
                                                )
                                            })}

                                            <td className="text-right font-bold">
                                                {(() => {
                                                    const totalComponent = income.length + deduction.length
                                                    const baseIndex = rowIndex * totalComponent

                                                    const incomeTotal = income.reduce((sum, _, i) => {
                                                        const v = watchedDetails?.[baseIndex + i]?.amount ?? 0
                                                        return sum + v
                                                    }, 0)

                                                    const deductionTotal = deduction.reduce((sum, _, i) => {
                                                        const v = watchedDetails?.[baseIndex + income.length + i]?.amount ?? 0
                                                        return sum + v
                                                    }, 0)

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

                    <div className="flex justify-end mt-[30px] mb-[30px]">
                        <Button color="primary" 
                            className="min-w-[100px]"
                            type="button"
                            permission="ALL"
                            onClick={
                                handleSubmit(onSubmit)
                            }
                        >
                            SAVE
                        </Button>
                    </div>

                </Card.Body>
            </Card>
        </section>
    )
}