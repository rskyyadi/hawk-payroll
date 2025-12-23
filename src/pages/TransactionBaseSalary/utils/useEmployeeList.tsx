/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"
import { useApi } from "@/utils"
import { EmployeeBaseSalaryList } from "../types/EmployeeTypes"

type Response = {
  payload: EmployeeBaseSalaryList[]
}

export function useEmployeeList() {
  const api = useApi()
  const [data, setData] = useState<EmployeeBaseSalaryList[]>([])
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
