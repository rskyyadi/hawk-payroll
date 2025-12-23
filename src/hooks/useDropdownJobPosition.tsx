import { SelectOption, SuccessFetch } from "@/types"
import { useApi } from "@/utils"
import { useEffect, useState } from "react"

type DropdownJobPosition = {
  job_position_id: number
  job_position_name: string
}
type useDropdownJobPosition = {
  withAllData?: boolean
}

export const useDropdownJobPosition = (props?: useDropdownJobPosition) => {
  const api = useApi()
  const [data, setData] = useState<SelectOption[]>([])
  const [loading, setLoading] = useState(false)

  const refetch = (divisi_id?: string) => {
    setLoading(true)

    api.get("/jobposition/", { params: { divisi_id } })
    .then((res: SuccessFetch<{ payload: DropdownJobPosition[] }>) => { 
      setData(res.data.payload.map(item => ({ 
        label: item?.job_position_name, 
        value: String(item?.job_position_id)
      })))
    })
    .catch(() => setData([]))
    .finally(() => setLoading(false))
  }

  useEffect(() => {
    setLoading(true)

    api.get("/jobposition/")
    .then((res: SuccessFetch<{ payload: DropdownJobPosition[] }>) => { 
      setData(res.data.payload.map(item => ({ 
        label: item?.job_position_name, 
        value: String(item?.job_position_id)
      })))
    })
    .catch(() => setData([]))
    .finally(() => setLoading(false))
    // eslint-disable-next-line
  }, [])

  return { 
    data: props?.withAllData ? [{ label: "ALL", value: "" }, ...data] : data, 
    loading, 
    refetch 
  }
}