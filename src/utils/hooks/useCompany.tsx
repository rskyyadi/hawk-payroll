import { useEffect, useState } from "react"
import { useApi } from "./useApi"
import { CompanyType, SuccessFetch } from "@/types"

export function useCompany() {
  const api = useApi()
  const [data, setData] = useState<CompanyType | null>(null)
  const [isLoading, setLoading] = useState(true)

  const fetchingData = () => api.get(`/settingcompany/`)

  const fetchData = () => {
    setLoading(true)

    fetchingData()
    .then((res: SuccessFetch<{ payload: CompanyType[] }>) => { 
        setData(res.data.payload[0])
     })
    .catch(() => setData(null))
    .finally(() => setLoading(false))
  }
  const refetch = () => fetchData()

  useEffect(() => {
    refetch()

    return () => {
      setData(null)
      setLoading(true)
    }
    // eslint-disable-next-line
  }, [])

  return { data, isLoading, refetch }
}