import { useEffect, useState } from "react"
import { useCoreApi } from "@/utils"
import { SuccessFetch } from "@/types"
import { SalaryListSchema, SalaryParams } from "../types"

type DataType = {
  payload: SalaryListSchema
}

export const useGetListSalary = (props: SalaryParams) => {
  const api = useCoreApi()
  const [data, setData] = useState<SalaryListSchema | null>(null)
  const [loading, setLoading] = useState(true)

  const params: { [key: string]: number | string | undefined } = {};
  if (props?.payroll_create_salary_id) params.payroll_create_salary_id = props?.payroll_create_salary_id;

  const fetchUrl = () => api.get("/payroll-transaction-create-salary/get_data_create_salary", { params })

  const fetchData = () => {
    setLoading(true)

    fetchUrl()
    .then((res: SuccessFetch<DataType>) => setData(res.data.payload))
    .catch(() => setData(null))
    .finally(() => setLoading(false))
  }

  const refetch = () => fetchData()

  useEffect(() => {
    fetchData()

    return () => {
      setData(null)
      setLoading(true)
    }

    // eslint-disable-next-line
  }, [props])

  return { data, loading, refetch }
}

