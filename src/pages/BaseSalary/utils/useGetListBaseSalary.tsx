import { useEffect, useState } from "react"
import { useCoreApi } from "@/utils"
import { SuccessFetch } from "@/types"
import { BaseSalaryListSchema, BaseSalaryParams } from "../types"

type DataType = {
  payload: BaseSalaryListSchema[]
  pagination_data: {
    total: number
    page: number
    size: number
    pages: number
  }
}

export const useGetListBaseSalary = (props: BaseSalaryParams) => {
   const defaultValue = {
    payload: [],
    pagination_data: {
      page: 0,
      pages: 0,
      size: 0,
      total: 0
    }
  }

  const api = useCoreApi()
  const [data, setData] = useState<DataType>(defaultValue)
  const [loading, setLoading] = useState(true)

  const params: { [key: string]: number | string | undefined } = {};
  if (props?.search) params.page = props?.search;
  if (props?.department_id) params.keyword = props?.department_id;
  if (props?.job_position_id) params.limit = props?.job_position_id;
  if (props?.payroll_period_id) params.department = props?.payroll_period_id;

  const fetchUrl = () => api.get("/payroll-base-salary/get_register_base_salary", { params })

  const fetchData = () => {
    setLoading(true)

    fetchUrl()
    .then((res: SuccessFetch<DataType>) => setData(res.data))
    .catch(() => setData(defaultValue))
    .finally(() => setLoading(false))
  }

  const refetch = () => fetchData()

  useEffect(() => {
    fetchData()

    return () => {
      setData(defaultValue)
      setLoading(true)
    }

    // eslint-disable-next-line
  }, [props])

  return { data, loading, refetch }
}

