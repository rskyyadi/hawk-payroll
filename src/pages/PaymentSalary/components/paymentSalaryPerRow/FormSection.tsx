import { BaseTable, Button, DateInput, Input, NumberInput, Select } from "@/components";
import { Controller, useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { PaymentSalaryFormType } from "../../schemas/paymentSalarySchema";
import { convertNumber, useBalance, useCoacheque, useLocation, useProject } from "@/utils";
import { useEffect } from "react";

export function FormSection(props: {
    onSubmit?: () => void
}) {

    // form
    const { control, setValue } = useFormContext<PaymentSalaryFormType>()
    const employeeName = useWatch({ control, name: "employee_name" })
    const locationName = useWatch({ control, name: "location_name" })
    const salaryCode = useWatch({ control, name: "salary_code" })
    const balance = useWatch({ control, name: "balance" })

    const { fields } = useFieldArray({
        control,
        name: "details"
    })

    const details = useWatch({
        control,
        name: "details",
    })

    // hooks
    const { data: dataProject, isLoading: isLoadingProject } = useProject()
    const {data: dataLocation, isLoading: isLoadingLocation} = useLocation()

    const totalIncome = fields.filter(item => item.payroll_type === '1').reduce((prev, curr) => prev + Number(curr.amount_component), 0)
    const totalDeduction = fields.filter(item => item.payroll_type === '2').reduce((prev, curr) => prev + Number(curr.amount_component), 0)
    const paymentSalary = Number(totalIncome) - Number(totalDeduction)

    const defaultProjectId = dataProject?.find((item) => item.label === "General Operation")?.value ?? ""

    useEffect(() => {
        if (!defaultProjectId || !details?.length) return

        details.forEach((item, index) => {
            if (!item.project_id) {
                setValue(
                    `details.${index}.project_id`,
                    defaultProjectId,
                    { shouldDirty: false }
                )
            }
        })
    }, [defaultProjectId, details, setValue])


    return (
        <>
            <div className="mt-3 lg:flex justify-between gap-[200px]">
                <div className="flex flex-col gap-2 w-full">
                    <Input
                        label="PAY TO"
                        className="w-full"
                        value={employeeName}
                    />

                    <Controller
                        control={control}
                        name="location_id"
                        render={({ field }) => (
                            <Select
                                label="LOCATION"
                                options={dataLocation}
                                value={dataLocation.find(item => item.value === field.value)}
                                onChange={(option) => field.onChange(option?.value)}
                                isLoading={isLoadingLocation}
                            />
                        )}
                    />

                    <Input
                        label="SALARY ID"
                        className="w-full"
                        value={salaryCode}
                    />
                </div>

                <div className="flex flex-col gap-2 w-full">

                    <Controller
                        control={control}
                        name="trx_code"
                        render={({ field }) => (
                            <Input
                                label="PAYMENT SALARY"
                                className="w-full"
                                {...field}
                                disabled
                            />

                        )}
                    />

                    <Controller
                        control={control}
                        name="transaction_date"
                        render={({ field }) => (
                            <DateInput
                                label="DATE"
                                selected={field.value ?? null}
                                onChange={(date: Date) => {
                                    field.onChange(date ?? "")
                                }}
                            />

                        )}
                    />

                </div>
            </div>

            <hr className="my-4" />

            <div className="my-4">
                <AccountPayrol />
            </div>

            <div className="my-4">
                <div className="text-center font-bold py-2 bg-slate-100">
                    COMPONENT SALARY
                </div>

                <div className="mt-4 overflow-x-auto border border-gray overflow-y-auto max-h-[400px]">
                    <BaseTable>
                        <thead className="!bg-black !text-white text-center">
                            <tr>
                                <th >NO</th>
                                <th>COMPONENT SALARY</th>
                                <th>TYPE</th>
                                <th>ACCOUNT</th>
                                <th>JOB</th>
                                <th>MEMO</th>
                                <th>AMOUNT</th>
                            </tr>
                        </thead>

                        <tbody>
                            {fields.map((item, index) => {
                                return (
                                    <tr key={item.id}>
                                        <td className="text-center">{index + 1}</td>
                                        <td>{item.payroll_component_name}</td>
                                        <td>{item.payroll_type === '1' ? 'INCOME' : 'DEDUCTION'}</td>
                                        <td>{`${item.coa_code} - ${item.coa_name}`}</td>
                                        <td>
                                            <Controller
                                                control={control}
                                                name={`details.${index}.project_id`}
                                                render={({ field, fieldState }) => (
                                                    <Select
                                                        className="w-[300px]"
                                                        options={dataProject}
                                                        isLoading={isLoadingProject}
                                                        value={dataProject.find((item: any) => item.value === field.value)}
                                                        onChange={(e) => {
                                                            field.onChange(e?.value)
                                                        }}
                                                        error={fieldState.error?.message}
                                                    />
                                                )}
                                            />
                                        </td>
                                        <td>
                                            <Controller
                                                control={control}
                                                name={`details.${index}.memo`}
                                                render={({ field, fieldState }) => (
                                                    <Input
                                                        {...field}
                                                        error={fieldState.error?.message}
                                                    />
                                                )}
                                            />
                                        </td>
                                        <td className="text-right">
                                            {convertNumber(Number(item.amount_component) ?? 0).intoCurrency}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </BaseTable>
                </div>
                <div className="mt-5 flex justify-end">
                    <div className="text-right">
                        <div className="font-bold">
                            PAYMENT SALARY : {convertNumber(paymentSalary).intoCurrency}
                        </div>
                        <Button
                            color="primary"
                            className="mt-3"
                            onClick={props.onSubmit}
                            disabled={Number(paymentSalary) > Number(balance)}
                        >
                            PAYMENT
                        </Button>
                    </div>
                </div>

            </div>
        </>
    )
}


function AccountPayrol() {

    // form
    const { control, setValue } = useFormContext<PaymentSalaryFormType>()
    const coaPayrolId = useWatch({ control, name: "coa_payroll_id" })
    const transaction_date = useWatch({ control, name: "transaction_date" })
    const balance = useWatch({ control, name: "balance" })

    // hooks
    const { data: dataCoacheque, isLoading: isLoadingCoacheque } = useCoacheque()
    const { refetch } = useBalance('/spendmoney/balance')


    // effect
    useEffect(() => {
        if (coaPayrolId && transaction_date) {
            refetch(coaPayrolId, transaction_date).then((value) => {
                setValue("balance", Number(value))
            })
        }

        // eslint-disable-next-line
    }, [coaPayrolId, transaction_date])


    return (
        <div className="lg:flex gap-2">
            <div>
                <Controller
                    control={control}
                    name="coa_payroll_id"
                    render={({ field, fieldState }) => (
                        <Select
                            label="ACCOUNT PAYROLL"
                            className="w-full lg:w-[500px]"
                            options={dataCoacheque}
                            error={fieldState.error?.message}
                            isLoading={isLoadingCoacheque}
                            value={dataCoacheque.find(item => item.value === field.value)}
                            onChange={(option) => field.onChange(option?.value)}
                        />
                    )}
                />
            </div>
            <div>
                <NumberInput
                    label="BALANCE"
                    inputClass="w-full lg:w-[300px] text-right"
                    value={balance ?? 0}
                    disabled
                />
            </div>
        </div>
    )
}