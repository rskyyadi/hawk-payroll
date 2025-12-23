/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react"
import {  useCoreApi } from "./useApi"
import {  RolePayrollType, SuccessFetch } from "@/types"

type Response = {
  payload: RolePayrollType[]
}

export function useRolePayrollList() {
  const api = useCoreApi()
  const [data, setData] = useState<RolePayrollType[]>([])
  const [isLoading, setLoading] = useState(false)

  const fetchData = () => {
    setLoading(true)

    api
      .get("payroll-role/get_all")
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
      value: item.payroll_role_id.toString(),
      label: item.payroll_role_name,
    }))
  }
}
