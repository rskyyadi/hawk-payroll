import { useEffect, useState } from "react"
import { useApi } from "./useApi"
import { SelectOption, SuccessFetch } from "@/types"
export function useDivisi() {
  const api = useApi()
  const [dataDivisi, setData] = useState<SelectOption[]>([])
  const [isLoadingDivisi, setLoading] = useState(true)

  useEffect(() => {
    api.get("/divisi/")
    .then((res: SuccessFetch<{
      payload: {
        divisi_id: number
        divisi_name: string
      }[]
    }>) => { setData(res.data.payload.map(item => { return { label: item.divisi_name, value: item.divisi_id.toString() }}))})
    .catch(() => setData([]))
    .finally(() => setLoading(false))
  
    return () => {
      setData([])
      setLoading(true)
    }

    // eslint-disable-next-line
  }, [])

  return { dataDivisi, isLoadingDivisi }
}