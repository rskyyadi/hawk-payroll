import { useMemo, useState } from "react";
import {
  BaseTable,
  Card,
  Input, 
  HeaderMenu,
  Select,
  NumberInput,
  ActionButton,
  TableFetching,
  Button
} from "@/components";
import { Controller, FormProvider, useFieldArray, useForm } from "react-hook-form";
import { useGetListBaseSalary } from "./utils";
import { BaseSalaryListSchema, BaseSalaryParams } from "./types";
import { convertNumber, useApi } from "@/utils";
import { useDropdownDepartement, useDropdownJobPosition, useDropdownPeriode } from "@/hooks";
import toast from "react-hot-toast";

type BaseSalaryListPageSchema = { base_salary: BaseSalaryListSchema[] }

export const BaseSalaryListPage = () => {
  const api = useApi()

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

  const dummy = [
    {
    payroll_base_salary_id: 1,
    code: "002",
    employee_id: null,
    employee_name: "NAMA",
    departement_id: null,
    departement_name: "NAMA",
    position_id: null,
    position_name: "NAMA",
    periode_id: null,
    periode_name: "NAMA",
    gaji_pokok: 10000,
    tunjangan: 10000,
    cash_bone: 10000,
    bpjs: 10000,
    balance: 10000,
    }
  ]

  const defaultValues: BaseSalaryListPageSchema = { base_salary: dummy ?? [] }
  const methods = useForm<BaseSalaryListPageSchema>({ defaultValues })
  const { fields } = useFieldArray({ control: methods.control, name: "base_salary" })

  const onSubmitSingleSalary = (value: BaseSalaryListSchema) => {
    return new Promise<void>((resolve) => {
      toast.promise(api.post("/payroll-base-salary/save", value), {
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
    return new Promise<void>((resolve) => {
      toast.promise(api.post("/payroll-base-salary/save-batch", value?.base_salary), {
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
  const onDeleteBaseSalary = (payroll_base_salary_id: number) => {
    return new Promise<void>((resolve) => {
      toast.promise(api.delete(`/payroll-base-salary/delete/${payroll_base_salary_id}`), {
        loading: "Loading...",
        success: (res) => res.data.message,
        error: (err) => err.response.data.message
      })
      .then(() => getDataBaseSalary.refetch())
      .catch(() => {})
      .finally(resolve)
    })
  }

  const isEmpty = getDataBaseSalary?.loading || getDataBaseSalary?.data?.payload?.length === 0

  return (
    <section className="px-5 pt-2 flex flex-col">
      <HeaderMenu title="REGISTER | BASE SALARY"/>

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
                  <th colSpan={2} className="border border-white">INCOME</th>
                  <th colSpan={2} className="border border-white">DEDUCTION</th>
                  <th rowSpan={2} className="border border-white">BALANCE</th>
                  <th rowSpan={2} className="border border-white">ACTION</th>
                </tr>
                <tr>
                  <th className="border border-white">GAJI POKOK</th>
                  <th className="border border-white">TUNJANGAN</th>
                  <th className="border border-white">KAS BONE</th>
                  <th className="border border-white">BPJS</th>
                </tr>
              </thead>
              <tbody>
                {isEmpty ? <TableFetching colSpan={12} loading={getDataBaseSalary?.loading} /> : fields?.map((arrField, key) => {
                  return (
                    <Controller
                      key={arrField.id}
                      control={methods.control}
                      name={`base_salary.${key}`}
                      render={({ field }) => {
                        if (isUpdate === key) {
                          return (
                            <FormTableBaseSalary
                              key={arrField?.id}
                              dataNumber={key + 1}
                              action="edit"
                              defaultValues={field?.value}
                              onCancle={() => setIsUpdate(null)}
                              onSubmit={onSubmitSingleSalary}
                            />
                          )
                        } else {
                          return (
                            <tr>
                              <td className="text-center border border-black px-0">{key + 1}</td>
                              <td className="border border-black">{field?.value?.code ?? "-"}</td>
                              <td className="border border-black">{field?.value?.employee_name ?? "-"}</td>
                              <td className="border border-black">{field?.value?.departement_name ?? "-"}</td>
                              <td className="border border-black">{field?.value?.position_name ?? "-"}</td>
                              <td className="border border-black">{field?.value?.periode_name ?? "-"}</td>
                              <td className="text-right border border-black">{field?.value?.gaji_pokok ? convertNumber(field?.value?.gaji_pokok).intoCurrency : "-"}</td>
                              <td className="text-right border border-black">{field?.value?.tunjangan ? convertNumber(field?.value?.tunjangan).intoCurrency : "-"}</td>
                              <td className="text-right border border-black">{field?.value?.cash_bone ? convertNumber(field?.value?.cash_bone).intoCurrency : "-"}</td>
                              <td className="text-right border border-black">{field?.value?.bpjs ? convertNumber(field?.value?.bpjs).intoCurrency : "-"}</td>
                              <td className="text-right border border-black">{field?.value?.balance ? convertNumber(field?.value?.balance).intoCurrency : "-"}</td>
                              <td className="text-center border border-black">
                                <div className="flex justify-center items-center">
                                  <ActionButton.Update onClick={() => setIsUpdate(key)} />
                                  <ActionButton.Delete type="button" onClick={() => onDeleteBaseSalary(field?.value?.payroll_base_salary_id)} />
                                </div>
                              </td>
                            </tr>
                            )
                        }
                        }}
                    />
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
    </section>
  );
}

type Action = "add" | "edit"

type FormTableBaseSalary = {
  dataNumber?: number
  action: Action
  defaultValues?: BaseSalaryListSchema
  onCancle?: () => void
  onSubmit: (value: BaseSalaryListSchema) => void
}
const FormTableBaseSalary = (props: FormTableBaseSalary) => {
  const defaultValues: BaseSalaryListSchema = useMemo(() => ({
    payroll_base_salary_id: Number(props?.defaultValues?.payroll_base_salary_id),
    code: props?.defaultValues?.code ?? "",
    employee_id: props?.defaultValues?.employee_id ?? null,
    employee_name: props?.defaultValues?.employee_name ?? "",
    departement_id: props?.defaultValues?.departement_id ?? null,
    departement_name: props?.defaultValues?.departement_name ?? "",
    position_id: props?.defaultValues?.position_id ?? null,
    position_name: props?.defaultValues?.position_name ?? "",
    periode_id: props?.defaultValues?.periode_id ?? null,
    periode_name: props?.defaultValues?.periode_name ?? "",
    gaji_pokok: props?.defaultValues?.gaji_pokok ?? null,
    tunjangan: props?.defaultValues?.tunjangan ?? null,
    cash_bone: props?.defaultValues?.cash_bone ?? null,
    bpjs: props?.defaultValues?.bpjs ?? null,
    balance: props?.defaultValues?.balance ?? null,
  }), [props?.defaultValues])

  const methods = useForm<BaseSalaryListSchema>({ defaultValues }) 

//   const [qty_order, price_measure, discount, received, price_level_name] = methods.watch([
//     "qty_order",
//     "price_measure",
//     "discount",
//     "received",
//     "price_level_name",
//   ])

//   useEffect(() => methods.reset(defaultValues), [defaultValues])

//   useEffect(() => {
//     methods.setValue(
//       "total",
//       calculateTotalSalesOrderDetail(methods.getValues()).finalPrice
//     )
//   }, [qty_order, price_measure, discount])

  return (
    <FormProvider {...methods}>
      <tr className="no-padding-body">
        <td className="border border-black">{props?.dataNumber ?? "-"}</td>
        <td className="border border-black">{props?.defaultValues?.code ?? "-"}</td>
        <td className="border border-black">{props?.defaultValues?.employee_name ?? "-"}</td>
        <td className="border border-black">{props?.defaultValues?.departement_name ?? "-"}</td>
        <td className="border border-black">{props?.defaultValues?.position_name ?? "-"}</td>
        <td className="border border-black">{props?.defaultValues?.periode_name ?? "-"}</td>
        <td className="text-center border border-black">
          <Controller
            control={methods.control}
            name="gaji_pokok"
            render={({ field, fieldState }) => (
              <NumberInput
                inputClass="my-[-10px] mx-[-14px]"
                textRight
                value={field.value}
                ref={field.ref}
                onValueChange={(value) => field.onChange(value.floatValue)}
                error={fieldState.error?.message}
              />
            )}
          />
        </td>
        <td className="text-center border border-black">
          <Controller
            control={methods.control}
            name="tunjangan"
            render={({ field, fieldState }) => (
              <NumberInput
                inputClass="my-[-10px] mx-[-14px]"
                textRight
                value={field.value}
                ref={field.ref}
                onValueChange={(value) => field.onChange(value.floatValue)}
                error={fieldState.error?.message}
              />
            )}
          />
        </td>
        <td className="text-center border border-black">
          <Controller
            control={methods.control}
            name="cash_bone"
            render={({ field, fieldState }) => (
              <NumberInput
                inputClass="my-[-10px] mx-[-14px]"
                textRight
                value={field.value}
                ref={field.ref}
                onValueChange={(value) => field.onChange(value.floatValue)}
                error={fieldState.error?.message}
              />
            )}
          />
        </td>
        <td className="text-center border border-black">
          <Controller
            control={methods.control}
            name="bpjs"
            render={({ field, fieldState }) => (
              <NumberInput
                inputClass="my-[-10px] mx-[-14px]"
                textRight
                value={field.value}
                ref={field.ref}
                onValueChange={(value) => field.onChange(value.floatValue)}
                error={fieldState.error?.message}
              />
            )}
          />
        </td>
        <td className="text-right border border-black">{props?.defaultValues?.balance ? convertNumber(props?.defaultValues?.balance).intoCurrency : "-"}</td>
        <td className="text-center border border-black">
          {props.action === "edit" && (
            <div className="flex items-center">
              <ActionButton.Check onClick={() => methods.handleSubmit((data) => props.onSubmit(data))() } />
              <ActionButton.Close className="my-[-10px]" onClick={props?.onCancle} />
            </div>
          )}
        </td>
      </tr>
    </FormProvider>
  )
}