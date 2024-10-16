/* eslint-disable react-hooks/exhaustive-deps */

import { SuccessFetch } from "@/types"
import { useApi } from "@/utils"
import { useEffect, useState } from "react"

export type Project = {
  project_id: number
  project_name: string
  address: string
  country_id: number
  country_name: string
  province_id: number
  province_name: string
  regency_id: number
  regency_name: string
  subdistrict_id: number
  subdistrict_name: string
  village_id: number
  village_name: string
  note: string
  company_code: string
  is_deleted: boolean
}

type Response = {
  payload: Project[]
}

export function useProjectList() {
  const api = useApi()
  const [data, setData] = useState<Project[]>([])
  const [isLoading, setLoading] = useState(false)

  const fetchData = () => {
    setLoading(true)

    api
      .get("/project/")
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
      label: item.project_name,
      value: item.project_id.toString()
    }))
  }
}
