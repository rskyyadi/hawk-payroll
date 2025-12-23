/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"
import { useCoreApi } from "@/utils"
import { StaffAccessType } from "../types/StaffAccessType"

type Response = {
  payload: StaffAccessType[]
}

export function useList() {
  const api = useCoreApi()
  const [data, setData] = useState<StaffAccessType[]>([])
  const [isLoading, setLoading] = useState(false)

  const fetchData = () => {
    setLoading(true)

    api
      .get("payroll-employee-access/get-all")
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
    refetch
  }
}
