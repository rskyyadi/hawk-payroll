import { useEffect, useState } from "react";
import {
  BaseTable,
  Card,
  HeaderMenu,
  Select,
  ActionButton,
  TableFetching,
  Button,
  NumberInput
} from "@/components";
import { Controller, FormProvider, useFieldArray, useForm, useFormContext } from "react-hook-form";
import { useGetListSalary } from "./utils";
import { SalaryListSchema, SalaryParams } from "./types";
import { convertNumber, useCoreApi } from "@/utils";
import { useDropdownSalaryId } from "@/hooks";
import toast from "react-hot-toast";
import { ApprovalStatusEnum } from "@/enums";

type SalaryListPageSchema = { base_salary: SalaryListSchema }
type SalaryRow = SalaryListSchema["rows"][number]

const emptyBaseSalary: SalaryListSchema = {
  columns: { income: [], deduction: [] },
  rows: [],
}

export const SalaryListPage = () => {
  const api = useCoreApi()
  const getDataSalaryId = useDropdownSalaryId()
  const maxSalaryId = getDataSalaryId?.data?.length ? Math.max(...getDataSalaryId.data.map(item => Number(item?.value))) : null;

  const [isUpdate, setIsUpdate] = useState<number | null>(null)
  const [filterOutside, setFilterOutside] = useState<SalaryParams>({
    payroll_create_salary_id: undefined
  })

  const getDataSalary = useGetListSalary(filterOutside);

  const methods = useForm<SalaryListPageSchema>({ defaultValues: { base_salary: emptyBaseSalary }})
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
      toast.promise(api.put("/payroll-transaction-create-salary/update-single-row", payload), {
        loading: "Loading...",
        success: (res) => res?.data?.message,
        error: (err) => err?.response?.data?.message
      })
      .then(() => {
        getDataSalary.refetch()
        setIsUpdate(null)
      })
      .catch(() => getDataSalary.refetch())
      .finally(resolve)
    })
  }
  const onSubmitBatchSalary = (value: SalaryListPageSchema) => {
    const payload = value.base_salary.rows.flatMap((row) => buildPayload(row))
    
    return new Promise<void>((resolve) => {
      toast.promise(api.put("/payroll-transaction-create-salary/update-single-row", payload), {
        loading: "Loading...",
        success: (res) => res?.data?.message,
        error: (err) => err?.response?.data?.message
      })
      .then(() => {
        getDataSalary.refetch()
        setIsUpdate(null)
      })
      .catch(() => getDataSalary.refetch())
      .finally(resolve)
    })
  }
  const onDeleteSalary = (employee_id: number, payroll_period_id: number) => {
    return new Promise<void>((resolve) => {
      toast.promise(api.delete(`/payroll-transaction-create-salary/delete-single-row?employee_id=${employee_id}&payroll_periode_id=${payroll_period_id}`), {
        loading: "Loading...",
        success: (res) => res.data.message,
        error: (err) => err.response.data.message
      })
      .then(() => getDataSalary.refetch())
      .catch(() => {})
      .finally(resolve)
    })
  }
  const onDeleteSalaryBatch = () => {
    return new Promise<void>((resolve) => {
      toast.promise(api.delete(`/payroll-transaction-create-salary/delete/${filterOutside?.payroll_create_salary_id}`), {
        loading: "Loading...",
        success: (res) => res.data.message,
        error: (err) => err.response.data.message
      })
      .then(() => getDataSalary.refetch())
      .catch(() => {})
      .finally(resolve)
    })
  }

  const watchedRows = methods.watch("base_salary.rows") || [];
  const incomeColumns = methods.watch("base_salary.columns.income") ?? []
  const deductionColumns = methods.watch("base_salary.columns.deduction") ?? []

  const isEmpty = getDataSalary?.loading || fields.length === 0

  useEffect(() => {
    if (getDataSalary?.data) {
      methods.reset({ base_salary: getDataSalary.data })
    }
  }, [getDataSalary?.data, methods])

  useEffect(() => {
    if (maxSalaryId && !filterOutside.payroll_create_salary_id) {
      setFilterOutside((prev) => ({
        ...prev,
        payroll_create_salary_id: maxSalaryId
      }));
    }

    // eslint-disable-next-line
  }, [maxSalaryId]);

  return (
    <section className="px-5 pt-2 flex flex-col">
      <HeaderMenu title="REGISTER | SALARY"/>

      <FormProvider {...methods}>
        <Card>
          <Card.Body className="flex-row justify-between items-end sticky top-[28px] z-[2] bg-white">
            <Select
              label="SALARY ID"
              placeholder="Select salary id"
              className="lg:w-[400px] md:w-full me-2"
              width={true}
              isLoading={getDataSalaryId?.loading}
              options={getDataSalaryId?.data}
              value={getDataSalaryId?.data?.find((item) => item.value === String(filterOutside?.payroll_create_salary_id) )}
              onChange={(e) => setFilterOutside({ ...filterOutside, payroll_create_salary_id: Number(e?.value) })}
            />
            {(!isEmpty && getDataSalary?.data?.rows?.[0]?.approve_status !== ApprovalStatusEnum.APPROVE) && <Button color="error" onClick={() => onDeleteSalaryBatch()}>DELETE</Button>}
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
                  {isEmpty ? <TableFetching colSpan={12} loading={getDataSalary?.loading} /> : fields?.map((arrField, key) => {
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
                            getDataSalary.refetch()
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
                            {value.approve_status !== ApprovalStatusEnum.APPROVE && (
                              <ActionButton.Delete type="button" onClick={() => onDeleteSalary(Number(value?.employee_id), Number(value?.payroll_period_id))} />
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}

                  {fields.length > 0 && (
                    <tr className="bg-gray-100 font-bold">
                      <td className="border border-black text-center" colSpan={6} />

                      {incomeColumns.map((col) => {
                        const totalIncome = watchedRows.reduce((sum, row) => {
                          const v = row?.[col]?.amount;
                          return sum + (Number(v) || 0);
                        }, 0);

                        return (
                          <td key={`total-income-${col}`} className="text-right border border-black">
                            {convertNumber(totalIncome).intoCurrency}
                          </td>
                        );
                      })}

                      {deductionColumns.map((col) => {
                        const totalDeduction = watchedRows.reduce((sum, row) => {
                          const v = row?.[col]?.amount;
                          return sum + (Number(v) || 0);
                        }, 0);

                        return (
                          <td key={`total-deduction-${col}`} className="text-right border border-black">
                            {convertNumber(totalDeduction).intoCurrency}
                          </td>
                        );
                      })}

                      <td className="text-right border border-black">
                        {convertNumber(
                          watchedRows.reduce((sum, row) => {
                            return sum + (Number(row?.Total) || 0);
                          }, 0)
                        ).intoCurrency}
                      </td>

                      <td className="border border-black" />
                    </tr>
                  )}
                </tbody>
              </BaseTable>
            </div>

            {!isEmpty && (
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
            )}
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