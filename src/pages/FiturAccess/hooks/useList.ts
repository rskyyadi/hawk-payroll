/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"
import { useCoreApi } from "@/utils"
import { FiturAccessType } from "../types/FiturAccessType"

type Response = {
  payload: FiturAccessType[]
}

export function useList() {
  const api = useCoreApi()
  const [data, setData] = useState<FiturAccessType[]>([])
  const [isLoading, setLoading] = useState(false)

  const fetchData = () => {
    setLoading(true)

    api
      .get("payroll-role-fitur/get-all")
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
