import { SelectOption, SuccessFetch } from "@/types"
import { useCoreApi } from "@/utils"
import moment from "moment"
import { useEffect, useState } from "react"

type DropdownDepartement = {
  payroll_create_salary_id: number
  trx_code: string
  periode_start: string
  periode_end: string
}
type useDropdownSalaryId = {
  withAllData?: boolean
}

export const useDropdownSalaryId = (props?: useDropdownSalaryId) => {
  const api = useCoreApi()
  const [data, setData] = useState<SelectOption[]>([])
  const [loading, setLoading] = useState(false)

  const refetch = () => {
    setLoading(true)

    api.get("/payroll-transaction-create-salary/master")
    .then((res: SuccessFetch<{ payload: DropdownDepartement[] }>) => { 
      setData(res.data.payload.map(item => ({ 
        label: `${item?.trx_code ?? ""} | ${moment(new Date(item?.periode_start)).format("DD/MM/YYYY") ?? ""} - ${moment(new Date(item?.periode_end)).format("DD/MM/YYYY") ?? ""}`, 
        value: String(item?.payroll_create_salary_id)
      })))
    })
    .catch(() => setData([]))
    .finally(() => setLoading(false))
  }

  useEffect(() => {
    setLoading(true)

    api.get("/payroll-transaction-create-salary/master")
    .then((res: SuccessFetch<{ payload: DropdownDepartement[] }>) => { 
      setData(res.data.payload.map(item => ({ 
        label: `${item?.trx_code ?? ""} | ${moment(new Date(item?.periode_start)).format("DD/MM/YYYY") ?? ""} - ${moment(new Date(item?.periode_end)).format("DD/MM/YYYY") ?? ""}`, 
        value: String(item?.payroll_create_salary_id)
      })))
    })
    .catch(() => setData([]))
    .finally(() => setLoading(false))
    // eslint-disable-next-line
  }, [])

  return { 
    data: props?.withAllData ? [{ label: "ALL", value: "" }, ...data] : data, 
    loading, 
    refetch 
  }
}