import { useEffect, useState } from "react";
import {
  BaseTable,
  Card,
  Input, 
  HeaderMenu,
  Select,
  ActionButton,
  TableFetching,
  Button,
  NumberInput
} from "@/components";
import { Controller, FormProvider, useFieldArray, useForm, useFormContext } from "react-hook-form";
import { useGetListBaseSalary } from "./utils";
import { BaseSalaryListSchema, BaseSalaryParams } from "./types";
import { convertNumber, useCoreApi } from "@/utils";
import { useDropdownDepartement, useDropdownJobPosition, useDropdownPeriode } from "@/hooks";
import toast from "react-hot-toast";

type BaseSalaryListPageSchema = { base_salary: BaseSalaryListSchema }
type SalaryRow = BaseSalaryListSchema["rows"][number]

const emptyBaseSalary: BaseSalaryListSchema = {
  columns: { income: [], deduction: [] },
  rows: [],
}

export const BaseSalaryListPage = () => {
  const api = useCoreApi()

  const [isUpdate, setIsUpdate] = useState<number | null>(null)
  const [filterOutside, setFilterOutside] = useState<BaseSalaryParams>({
    search: undefined,
    department_id: undefined,
    job_position_id: undefined,
    payroll_period_id: undefined
  })

  const getDataBaseSalary = useGetListBaseSalary(filterOutside);
  const getDataDepartement = useDropdownDepartement({ withAllData: true })
  const getDataJobPosition = useDropdownJobPosition({ withAllData: true })
  const getDataPeriode = useDropdownPeriode({ withAllData: true })

  const methods = useForm<BaseSalaryListPageSchema>({ defaultValues: { base_salary: emptyBaseSalary }})
  const { fields } = useFieldArray({ control: methods.control, name: "base_salary.rows", keyName: "fieldId", shouldUnregister: false })

  const buildPayload = (row: SalaryRow) => {
    const incomes = methods.getValues("base_salary.columns.income") ?? [];
    const deductions = methods.getValues("base_salary.columns.deduction") ?? [];

    const components = [...incomes, ...deductions]?.map((col) => {
        const cell = row?.[col];

        return {
          employee_id: row.employee_id,
          payroll_component_id: cell?.payroll_component_id ?? 0,
          payroll_type: cell?.payroll_type,
          payroll_period_id: row.payroll_period_id,
          department_id: row.department_id,
          job_position_id: row.job_position_id,
          amount: cell?.amount ? Number(cell.amount) : 0,
          payroll_base_salary_id: cell?.payroll_base_salary_id ?? null
        };
      })?.filter((item) => item.payroll_base_salary_id !== null);

    return components;
  };

  const onSubmitSingleSalary = (value: SalaryRow) => {
    const payload = buildPayload(value)

    return new Promise<void>((resolve) => {
      toast.promise(api.post("/payroll-base-salary/save-batch", payload), {
        loading: "Loading...",
        success: (res) => res?.data?.message,
        error: (err) => err?.response?.data?.message
      })
      .then(() => {
        getDataBaseSalary.refetch()
        setIsUpdate(null)
      })
      .catch(() => getDataBaseSalary.refetch())
      .finally(resolve)
    })
  }
  const onSubmitBatchSalary = (value: BaseSalaryListPageSchema) => {
    const payload = value.base_salary.rows.flatMap((row) => buildPayload(row))

    return new Promise<void>((resolve) => {
      toast.promise(api.post("/payroll-base-salary/save-batch", payload), {
        loading: "Loading...",
        success: (res) => res?.data?.message,
        error: (err) => err?.response?.data?.message
      })
      .then(() => {
        getDataBaseSalary.refetch()
        setIsUpdate(null)
      })
      .catch(() => getDataBaseSalary.refetch())
      .finally(resolve)
    })
  }
  const onDeleteBaseSalary = (employee_id: number, payroll_period_id: number) => {
    return new Promise<void>((resolve) => {
      toast.promise(api.delete(`/payroll-base-salary/delete-by-employee-period?employee_id=${employee_id}&payroll_period_id=${payroll_period_id}`), {
        loading: "Loading...",
        success: (res) => res.data.message,
        error: (err) => err.response.data.message
      })
      .then(() => getDataBaseSalary.refetch())
      .catch(() => {})
      .finally(resolve)
    })
  }

  const incomeColumns = methods.watch("base_salary.columns.income") ?? []
  const deductionColumns = methods.watch("base_salary.columns.deduction") ?? []

  const isEmpty = getDataBaseSalary?.loading || fields.length === 0

  useEffect(() => {
    if (getDataBaseSalary?.data) {
      methods.reset({ base_salary: getDataBaseSalary.data })
    }
  }, [getDataBaseSalary?.data, methods])

  return (
    <section className="px-5 pt-2 flex flex-col">
      <HeaderMenu title="REGISTER | BASE SALARY"/>

      <FormProvider {...methods}>
        <Card>
          <Card.Body className="flex-row justify-between items-center sticky top-[28px] z-[2] bg-white">
            <div>
              <Input 
                label="SEARCH" 
                className="lg:w-[300px] md:w-full mt-[-15px]" 
                placeholder="Search data..."
                value={filterOutside?.search}
                onChange={(e) => setFilterOutside({ ...filterOutside, search: e.target.value })}
              />
            </div>
            <div className="flex items-end mb-4 justify-between gap-1">
              <Select
                label="DEPARTMENT"
                placeholder="Select department"
                className="lg:w-[200px] md:w-full me-2"
                width={true}
                isLoading={getDataDepartement?.loading}
                options={getDataDepartement?.data}
                value={getDataDepartement?.data?.find((item) => item.value === String(filterOutside?.department_id) )}
                onChange={(e) => setFilterOutside({ ...filterOutside, department_id: Number(e?.value) })}
              />
              <Select
                label="POSITION"
                placeholder="Select position"
                className="lg:w-[200px] md:w-full me-2"
                width={true}
                isLoading={getDataJobPosition?.loading}
                options={getDataJobPosition?.data}
                value={getDataJobPosition?.data?.find((item) => item.value === String(filterOutside?.job_position_id) )}
                onChange={(e) => setFilterOutside({ ...filterOutside, job_position_id: Number(e?.value) })}
              />
              <Select
                label="PERIODE"
                placeholder="Select periode"
                className="lg:w-[200px] md:w-full me-2"
                width={true}
                isLoading={getDataPeriode?.loading}
                options={getDataPeriode?.data}
                value={getDataPeriode?.data?.find((item) => item.value === String(filterOutside?.payroll_period_id) )}
                onChange={(e) => setFilterOutside({ ...filterOutside, payroll_period_id: Number(e?.value) })}
              />
            </div>
          </Card.Body>

          <Card.Body>
            <div className="overflow-x-auto">
              <BaseTable>
                <thead className="!bg-black !text-white text-center">
                  <tr>
                    <th rowSpan={2} className="border border-white">NO</th>
                    <th rowSpan={2} className="border border-white">CODE</th>
                    <th rowSpan={2} className="border border-white">EMPLOYEE</th>
                    <th rowSpan={2} className="border border-white">DEPARTEMEN</th>
                    <th rowSpan={2} className="border border-white">POSITION</th>
                    <th rowSpan={2} className="border border-white">PERIODE</th>
                    {incomeColumns.length > 0 && (<th colSpan={incomeColumns.length} className="border border-white">INCOME</th>)}
                    {deductionColumns.length > 0 && (<th colSpan={deductionColumns.length} className="border border-white">DEDUCTION</th>)}
                    <th rowSpan={2} className="border border-white">BALANCE</th>
                    <th rowSpan={2} className="border border-white">ACTION</th>
                  </tr>
                  <tr>
                    {incomeColumns.map((col) => (<th key={`income-${col}`} className="border border-white">{col}</th>))}
                    {deductionColumns.map((col) => (<th key={`deduction-${col}`} className="border border-white">{col}</th>))}
                  </tr>
                </thead>
                <tbody>
                  {isEmpty ? <TableFetching colSpan={12} loading={getDataBaseSalary?.loading} /> : fields?.map((arrField, key) => {
                    const value = methods.getValues(`base_salary.rows.${key}`)

                    if (isUpdate === key) {
                      return (
                        <FormTableBaseSalary
                          key={arrField?.department_id}
                          dataNumber={key + 1}
                          action="edit"
                          defaultValues={value}
                          incomeColumns={incomeColumns}
                          deductionColumns={deductionColumns}
                          onCancle={() => {
                            setIsUpdate(null)
                            getDataBaseSalary.refetch()
                          }}
                          onSubmit={onSubmitSingleSalary}
                        />
                      )
                    }

                    return (
                      <tr>
                        <td className="text-center border border-black px-0">{key + 1}</td>
                        <td className="border border-black">{value?.employee_code ?? "-"}</td>
                        <td className="border border-black">{value?.employee_name ?? "-"}</td>
                        <td className="border border-black">{value?.department_name ?? "-"}</td>
                        <td className="border border-black">{value?.job_position_name ?? "-"}</td>
                        <td className="border border-black">{value?.payroll_period_name ?? "-"}</td>
                        {incomeColumns?.map((col) => (
                          <td key={`income-${key}-${col}`} className="text-right border border-black">
                            {value?.[col]?.amount !== undefined ? convertNumber(value?.[col]?.amount).intoCurrency : "-"}
                          </td>
                        ))}
                        {deductionColumns.map((col) => (
                          <td key={`deduction-${key}-${col}`} className="text-right border border-black">
                            {value?.[col]?.amount !== undefined ? convertNumber(value?.[col]?.amount).intoCurrency : "-"}
                          </td>
                        ))}
                        <td className="text-right border border-black">{value?.Total ? convertNumber(value?.Total).intoCurrency : "-"}</td>
                        <td className="text-center border border-black">
                          <div className="flex justify-center items-center">
                            <ActionButton.Update onClick={() => setIsUpdate(key)} />
                            <ActionButton.Delete type="button" onClick={() => onDeleteBaseSalary(Number(value?.employee_id), Number(value?.payroll_period_id))} />
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </BaseTable>
            </div>

            <div className="flex justify-end">
              <Button
                type="button"
                color="primary"
                className="mt-5" 
                loading={methods.formState.isSubmitting ? "true" : undefined}
                onClick={() => onSubmitBatchSalary(methods.getValues())}
              >
                SAVE
              </Button>
            </div>
          </Card.Body>
        </Card>
      </FormProvider>
    </section>
  );
}

type Action = "add" | "edit"

type FormTableBaseSalary = {
  dataNumber: number
  action: Action
  defaultValues?: SalaryRow
  incomeColumns: string[]
  deductionColumns: string[]
  onCancle?: () => void
  onSubmit: (value: SalaryRow) => void
}
const FormTableBaseSalary = (props: FormTableBaseSalary) => {
  const methods = useFormContext();

  return (
    <FormProvider {...methods}>
      <tr className="no-padding-body">
        <td className="border border-black">{props?.dataNumber ?? "-"}</td>
        <td className="border border-black">{props?.defaultValues?.employee_code ?? "-"}</td>
        <td className="border border-black">{props?.defaultValues?.employee_name ?? "-"}</td>
        <td className="border border-black">{props?.defaultValues?.department_name ?? "-"}</td>
        <td className="border border-black">{props?.defaultValues?.job_position_name ?? "-"}</td>
        <td className="border border-black">{props?.defaultValues?.payroll_period_name ?? "-"}</td>
        {props?.incomeColumns?.map((col) => (
          <td key={`income-edit-${col}`} className="border border-black">
            <Controller
              name={`base_salary.rows.${props.dataNumber - 1}.${col}.amount`}
              control={methods.control}
              render={({ field, fieldState }) => (
                <NumberInput
                  inputClass="my-[-10px] mx-[-14px]"
                  textRight
                  value={field.value}
                  ref={field.ref}
                  onValueChange={(value) => field.onChange(value.floatValue)}
                  error={fieldState.error?.message}
                  disabled={Boolean(props?.defaultValues?.[col]?.payroll_base_salary_id === null)}
                />
              )}
            />
          </td>
        ))}
        {props?.deductionColumns?.map((col) => (
          <td key={`deduction-edit-${col}`} className="border border-black">
            <Controller
              name={`base_salary.rows.${props.dataNumber - 1}.${col}.amount`}
              control={methods.control}
              render={({ field, fieldState }) => (
                <NumberInput
                  inputClass="my-[-10px] mx-[-14px]"
                  textRight
                  value={field.value}
                  ref={field.ref}
                  onValueChange={(value) => field.onChange(value.floatValue)}
                  error={fieldState.error?.message}
                  disabled={Boolean(props?.defaultValues?.[col]?.payroll_base_salary_id === null)}
                />
              )}
            />
          </td>
        ))}
        <td className="text-right border border-black">
          {(() => {
            const rowIndex = props.dataNumber - 1;
            const row = methods.watch(`base_salary.rows.${rowIndex}`);

            const totalIncome = props.incomeColumns.reduce((sum, col) => sum + (Number(row?.[col]?.amount) || 0), 0);
            const totalDeduction = props.deductionColumns.reduce((sum, col) => sum + (Number(row?.[col]?.amount) || 0), 0);
            const total = totalIncome - totalDeduction;

            return convertNumber(total).intoCurrency;
          })()}
        </td>
        <td className="text-center border border-black">
          {props.action === "edit" && (
            <div className="flex items-center">
              <ActionButton.Check 
                onClick={() => {
                  const rowIndex = props.dataNumber - 1;
                  const selectedRow = methods.getValues(`base_salary.rows.${rowIndex}`);
                  props.onSubmit(selectedRow);
                }} 
              />
              <ActionButton.Close className="my-[-10px]" onClick={props?.onCancle} />
            </div>
          )}
        </td>
      </tr>
    </FormProvider>
  )
}