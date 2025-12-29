import { BaseTable, Button, Card, DateInput, HeaderMenu, Input, Loading, NumberInput, PermissionLink, Select } from "@/components"
import moment from "moment"
import { convertNumber, useCoreApi } from "@/utils"
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form"
import toast from "react-hot-toast"
import { useNavigate } from "react-router"
import { useMasterSalary } from "../utils/useMasterSalary"
import { useEffect, useState } from "react"
import { useGetSalaryList } from "../utils/useGetSalaryList"
import { PayrollComponentValue, PayrollResponsePayload } from "../types/PaymentSalaryTypes"

export const CreatePaymentSalary = () => {
    const api = useCoreApi()
    const navigate = useNavigate()
    const today = moment().format('YYYY-MM-DD')
    const {isLoading:loadingMaster, dropdown:dropdownMaster} = useMasterSalary()
    const [selectedMaster, setSelectedMaster] = useState<string>("")
    const {isLoading:loadingSalary, data:dataSalary, refetch:refectSalary} = useGetSalaryList(selectedMaster)
    const initialPayload: PayrollResponsePayload = {
        columns: {
            income: [],
            deduction: [],
        },
        rows: [],
    };
    const { income, deduction } = dataSalary.columns;
    const [dataCreateSalary, setDataCreateSalary] = useState<PayrollResponsePayload>(initialPayload);
    
    useEffect(() => {
        if(selectedMaster !== ""){
            refectSalary()
            setDataCreateSalary(dataSalary);
        }
         //eslint-disable-next-line
    }, [selectedMaster]);

    const isPayrollComponentValue = (
        value: unknown
      ): value is PayrollComponentValue => {
        return (
            typeof value === "object" &&
            value !== null &&
            "amount" in value
        )
    }

    //mapping data 
    useEffect(() => {
        if (!dataSalary.rows.length || !selectedMaster) return
    
        const details = dataSalary.rows.flatMap((row) => {
            const incomeDetails = income.map((col) => {
                const cell = row[col]
            
                if (!isPayrollComponentValue(cell)) {
                    return {
                        employee_id: row.employee_id,
                        payroll_component_id: null,
                        payroll_type: 1,
                        payroll_periode_id: "",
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
                    payroll_periode_id: row.payroll_period_name,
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
                        payroll_periode_id: "",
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
                    payroll_periode_id: row.payroll_period_name,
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
    
        // replace(details)
        //eslint-disable-next-line
    }, [dataSalary, income, deduction, selectedMaster])
    
    return(
        <section className="px-5 pt-2 flex flex-col">
            <HeaderMenu title="TRANSACTION | PAYMENT SALARY"/>

            <Card>
                <Card.Body>
                    <div className="flex lg:grid-cols-2 gap-[30%] justify-between">
                        <div className="w-full">
                            <div className="flex-col items-center mt-3">
                                {/* <div className="w-40 whitespace-nowrap font-bold">SALARY ID</div> */}
                                <div className="flex-1">
                                    <Select
                                        label="SALARY ID"
                                        placeholder="Select Salari ID"
                                        className="lg:w-[400px] md:w-full me-2"
                                        width={true}
                                        isLoading={loadingMaster}
                                        options={dropdownMaster}
                                        value={
                                            selectedMaster
                                            ? dropdownMaster.find(
                                                (item) => item.value === selectedMaster.toString()
                                            )
                                            : null
                                        }
                                        onChange={(e) => {
                                            if (!e) {
                                                setSelectedMaster("");
                                                return;
                                            }
                                        
                                            const selected = dropdownMaster.find(
                                                item => item.value === e.value
                                            );
                                        
                                            if (!selected) return;
                                        
                                            setSelectedMaster(e.value);
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </Card.Body>
            </Card>

     
            <div className="overflow-x-auto p-2 mt-5 border border-gray mb-10">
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
                                ACTION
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
                    {loadingSalary ? ( 
                        <tr>
                            <td colSpan={9} className="text-center">
                                <Loading loading={loadingSalary} />
                            </td>
                        </tr>
                    ) : dataSalary.rows.length === 0 ? (
                        <tr>
                            <td colSpan={9} className="text-center">
                                No Data Available, please select the period 
                            </td>
                        </tr>
                    ) : (
                        dataSalary.rows.map((row, rowIndex) => {
                            return(
                                <tr key={`${row.employee_id}-${rowIndex}`}>
                                    <td 
                                        className="sticky left-0 bg-white z-20 text-center"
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
                                        const cell = row[col]

                                        if (!isPayrollComponentValue(cell)) {
                                            return <td key={col} className="text-right">0</td>
                                        }

                                        return (
                                            <td key={col} className="text-right">
                                            {convertNumber(cell.amount).intoCurrency}
                                            </td>
                                        )
                                    })}

                                    {/* DEDUCTION */}
                                    {deduction.map((col) => {
                                        const cell = row[col]

                                        if (!isPayrollComponentValue(cell)) {
                                            return <td key={col} className="text-right">0</td>
                                        }

                                        return (
                                            <td key={col} className="text-right">
                                            {convertNumber(cell.amount).intoCurrency}
                                            </td>
                                        )
                                    })}

                                    <td className="text-right font-bold">
                                        {convertNumber(row.Total).intoCurrency}
                                    </td>
                                    <td className="text-center">
                                        {row.date_payment !== null ? (
                                            <div> {row.date_payment}</div>
                                        ):(
                                            <PermissionLink
                                                permission={"ALL"}
                                                to={``}
                                                // to={`/project/${item.approve_status && item.approve_status.toString() === APPROVE_STATUS.PENDING?'edit':'edit'}/${item.project_id}`}
                                                className="mt-1"
                                            >
                                                <Button color="primary" 
                                                    className="min-w-[100px]"
                                                    type="button"
                                                    permission="ALL"
                                                >
                                                    PAYMENT 
                                                </Button>
                                            </PermissionLink>
                                        )}
                                    </td>
                                </tr>
                            )
                        })
                    )}
                    </tbody>
                </BaseTable>
            </div>
        
                
        </section>
    )
}