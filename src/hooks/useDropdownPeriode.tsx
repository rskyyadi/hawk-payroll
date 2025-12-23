import { PeriodeSalaryListSchema } from "@/pages/PeriodeSalary/types"
import { SelectOption, SuccessFetch } from "@/types"
import { useCoreApi } from "@/utils"
import { useEffect, useState } from "react"

type useDropdownPeriode = {
  withAllData?: boolean
}

export const useDropdownPeriode = (props?: useDropdownPeriode) => {
  const api = useCoreApi()
  const [data, setData] = useState<SelectOption[]>([])
  const [loading, setLoading] = useState(false)

  const refetch = () => {
    setLoading(true)

    api.get("/payroll-periode/get_all")
    .then((res: SuccessFetch<{ payload: PeriodeSalaryListSchema[] }>) => { 
      setData(res.data.payload.map(item => ({ 
        label: item?.payroll_periode_name, 
        value: String(item?.payroll_periode_id)
      })))
    })
    .catch(() => setData([]))
    .finally(() => setLoading(false))
  }

  useEffect(() => {
    setLoading(true)

    api.get("/payroll-periode/get_all")
    .then((res: SuccessFetch<{ payload: PeriodeSalaryListSchema[] }>) => { 
      setData(res.data.payload.map(item => ({ 
        label: item?.payroll_periode_name, 
        value: String(item?.payroll_periode_id)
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