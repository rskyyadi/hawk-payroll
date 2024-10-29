/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react"
import { SuccessFetch } from "@/types"
import { useApi } from "@/utils"

export type Location = {
  location_id: number
  location_name: string
  address: string
  description: string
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
  company_code: string
  created_at: string
  created_by: number
  is_deleted: boolean
}

type Response = {
  payload: Location[]
}

export function useLocationList() {
  const api = useApi()
  const [data, setData] = useState<Location[]>([])
  const [isLoading, setLoading] = useState(false)

  const fetchData = () => {
    setLoading(true)

    api
      .get("/location/")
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
      label: item.location_name,
      value: item.location_id.toString()
    }))
  }
}
