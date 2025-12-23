/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react"
import { useApi } from "./useApi"
import { EmployeeType, SuccessFetch } from "@/types"

type Response = {
  payload: EmployeeType[]
}

export function useEmployeeList() {
  const api = useApi()
  const [data, setData] = useState<EmployeeType[]>([])
  const [isLoading, setLoading] = useState(false)

  const fetchData = () => {
    setLoading(true)

    api
      .get("employee/")
      .then((res: SuccessFetch<Response>) => {
        const data = res.data.payload ?? []
        setData(data)
      })
      .catch(() => setData([]))
      .finally(() => setLoading(false))
  }

  const refetch = () => fetchData()

  useEffect(() => {
    fetchData()

    return () => {
      setData([])
      setLoading(false)
    }
  }, [])

  return {
    data,
    isLoading,
    refetch,
    dropdown: data.map((item) => ({
      value: item.employee_id.toString(),
      label: item.employee_name,
    }))
  }
}
