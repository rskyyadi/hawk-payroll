import { useEffect, useState } from "react"
import { useCoreApi } from "@/utils"
import { SuccessFetch } from "@/types"
import { BaseSalaryListSchema, BaseSalaryParams } from "../types"

type DataType = {
  payload: BaseSalaryListSchema
}

export const useGetListBaseSalary = (props: BaseSalaryParams) => {
  const api = useCoreApi()
  const [data, setData] = useState<BaseSalaryListSchema | null>(null)
  const [loading, setLoading] = useState(true)

  const params: { [key: string]: number | string | undefined } = {};
  if (props?.search) params.search = props?.search;
  if (props?.department_id) params.department_id = props?.department_id;
  if (props?.job_position_id) params.job_position_id = props?.job_position_id;
  if (props?.payroll_period_id) params.payroll_period_id = props?.payroll_period_id;

  const fetchUrl = () => api.get("/payroll-base-salary/get_register_base_salary", { params })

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

