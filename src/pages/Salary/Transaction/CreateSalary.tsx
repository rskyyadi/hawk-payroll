import { BaseTable, Card, DateInput, HeaderMenu, Input, Loading, NumberInput, Select } from "@/components"
import moment from "moment"
import { useSalaryId } from "./utils/useSalaryId"
import { useGetListPeriodeSalary } from "@/pages/PeriodeSalary/utils"
import { useEffect, useState } from "react"
import {
    isPayrollComponentValue,
    PayrollResponse,
    updatePayrollAmount,
  } from "./types/SalaryTypes"
import { convertNumber } from "@/utils"
import { useBaseSalary } from "./utils/useBaseSalary"

export const CreateSalary = () => {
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
                                    {/* <Controller
                                        name="salary_id"
                                        control={control}
                                        render={({ field, fieldState }) => ( */}
                                            <Input

                                                disabled={true}
                                                value={salaryID}
                                                // onChange={(value) => {
                                                //     field.onChange(value)
                                                // }}
                                                // error={fieldState.error?.message}
                                            />
                                        {/* )}
                                    /> */}
                                </div>
                            </div>

                            <div className="flex-col items-center mt-3">
                                <div className="w-40 whitespace-nowrap font-bold">PERIOD</div>
                                <div className="flex-1">
                                    {/* <Controller
                                        name="salary_id"
                                        control={control}
                                        render={({ field, fieldState }) => ( */}
                                            <Select
                                                 //ref={field.ref}
                                                className="grow"
                                                placeholder="Select Period"
                                                isLoading={loadingPeriod}
                                                options={dropdownPeriod ?? []}
                                                value={
                                                    selectedPeriod
                                                    ? dropdownPeriod.find(
                                                        (item) => item.value === selectedPeriod?.toString()
                                                    )
                                                    : null
                                                }
                                                onChange={(e) => setSelectedPeriod(Number(e?.value))}
                                                // error={fieldState.error?.message}
                                            />
                                        {/* )}
                                    /> */}
                                </div>
                            </div>


                        </div>

                        <div className="w-full items-end">
                            <div className="flex-col items-center mt-3">
                                <div className="w-40 whitespace-nowrap font-bold">DATE</div>
                                <div className="flex-1">
                                    {/* <Controller
                                        name="salary_id"
                                        control={control}
                                        render={({ field, fieldState }) => ( */}
                                            <DateInput
                                                // disabled={isDisabledForm}
                                                // error={fieldState.error?.message}
                                                // ref={field.ref}
                                                selected={moment(today).toDate()}
                                                // onChange={(value) =>
                                                //     field.onChange(moment(value).format("YYYY-MM-DD"))
                                                // }
                                            />
                                        {/* )}
                                    /> */}
                                </div>
                            </div>

                            <div className="flex-col items-center mt-3">
                                <div className="w-40 whitespace-nowrap font-bold">DURATION</div>
                                <div className="flex gap-10 justify-between">
                                    <div className="w-full">
                                        {/* <Controller
                                            name="salary_id"
                                            control={control}
                                            render={({ field, fieldState }) => ( */}
                                            
                                                <DateInput
                                                    // disabled={isDisabledForm}
                                                    // error={fieldState.error?.message}
                                                    // ref={field.ref}
                                                    selected={moment(today).toDate()}
                                                    // onChange={(value) =>
                                                    //     field.onChange(moment(value).format("YYYY-MM-DD"))
                                                    // }
                                                />
                                                
                                            {/* )}
                                        /> */}
                                    </div>
                                   

                                    <div className="w-full">
                                        {/* <Controller
                                            name="salary_id"
                                            control={control}
                                            render={({ field, fieldState }) => ( */}
                                            
                                                <DateInput
                                                    // disabled={isDisabledForm}
                                                    // error={fieldState.error?.message}
                                                    // ref={field.ref}
                                                    selected={moment(today).toDate()}
                                                    // onChange={(value) =>
                                                    //     field.onChange(moment(value).format("YYYY-MM-DD"))
                                                    // }
                                                />
                                                
                                            {/* )}
                                        /> */}
                                    </div>
                                </div>
                            </div>


                        </div>
                    </div>



                    <div className="overflow-x-auto mt-[50px]">
                        <BaseTable>
                            <thead className="!bg-black !text-white text-center">
                                <tr>
                                    <th rowSpan={2} className="border border-white">NO</th>
                                    <th rowSpan={2} className="border border-white">CODE</th>
                                    <th rowSpan={2} className="border border-white">EMPLOYEE</th>
                                    <th rowSpan={2} className="border border-white">DEPARTEMEN</th>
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
                                            <td>{rowIndex + 1}</td>
                                            <td>{row.employee_code}</td>
                                            <td>{row.employee_name}</td>
                                            <td>{row.department_name ?? "-"}</td>
                                            <td>{row.job_position_name ?? "-"}</td>
                                            <td>{row.payroll_period_name}</td>

                                            {/* INCOME */}
                                            {income.map((col) => {
                                                const cell = row[col];
                                                const amount = isPayrollComponentValue(cell)
                                                ? cell.amount
                                                : 0;

                                                return (
                                                <td key={col} className="text-right">
                                                    <NumberInput
                                                        textRight
                                                        value={amount}
                                                        onValueChange={(e) =>
                                                            setDataBaseSalary((prev) =>
                                                            updatePayrollAmount(
                                                                prev,
                                                                rowIndex,
                                                                col,
                                                                Number(e.value) || 0
                                                            ))
                                                        }
                                                    />
                                                </td>
                                                );
                                            })}

                                            {/* DEDUCTION */}
                                            {deduction.map((col) => {
                                                const cell = row[col];
                                                const amount = isPayrollComponentValue(cell)
                                                ? cell.amount
                                                : 0;

                                                return (
                                                <td key={col} className="text-right">
                                                    <NumberInput
                                                        textRight
                                                        value={amount}
                                                        onValueChange={(e) =>
                                                            setDataBaseSalary((prev) =>
                                                            updatePayrollAmount(
                                                                prev,
                                                                rowIndex,
                                                                col,
                                                                Number(e.value) || 0
                                                            ))
                                                        }
                                                    />
                                               
                                                </td>
                                                );
                                            })}

                                            <td className="text-right font-bold">
                                                {convertNumber(row.Total).intoCurrency}
                                            </td>
                                        </tr>
                                    )
                                })
                            )}
                            </tbody>

                        </BaseTable>
                        </div>

                </Card.Body>
            </Card>
        </section>
    )
}