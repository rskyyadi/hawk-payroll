import { useEffect, useState } from "react"
import { useCoreApi } from "@/utils"
import { SuccessFetch } from "@/types"
import { PeriodeSalaryListSchema } from "../types"


type DataType = {
  payload: PeriodeSalaryListSchema[]
  pagination_data: {
    total: number
    page: number
    size: number
    pages: number
  }
}

export const useGetListPeriodeSalary = () => {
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
  
  const fetchUrl = () => api.get("/payroll-periode/get_all")

  const fetchData = () => {
    setLoading(true)

    fetchUrl()
    .then((res: SuccessFetch<DataType>) => setData(res?.data))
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
  }, [])

  return { 
    data, 
    loading, 
    dropdown: data.payload?.map((item) => ({
      ...item,
      label: item.payroll_periode_name,
      value: item.payroll_periode_id!.toString()
    })),
    refetch 
  }
}

