/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"
import { useCoreApi } from "@/utils"
import { ItemBaseSalaryForm } from "../types/EmployeeTypes"

type Response = {
  payload: ItemBaseSalaryForm[]
}

export function useBaseSalaryList(payroll_component_id:number) {
  const api = useCoreApi()
  const [data, setData] = useState<ItemBaseSalaryForm[]>([])
  const [isLoading, setLoading] = useState(false)

  const params={
    payroll_component_id: payroll_component_id
}

  const fetchData = () => {
    setLoading(true)

    api
        .get("payroll-base-salary/get_all",{params})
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
  }
}
