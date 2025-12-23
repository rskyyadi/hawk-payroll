import { SelectOption, SuccessFetch } from "@/types"
import { useApi } from "@/utils"
import { useEffect, useState } from "react"

type DropdownDepartement = {
  department_id: number
  department_name: string
}
type UseDropdownDepartement = {
  withAllData?: boolean
}

export const useDropdownDepartement = (props?: UseDropdownDepartement) => {
  const api = useApi()
  const [data, setData] = useState<SelectOption[]>([])
  const [loading, setLoading] = useState(false)

  const refetch = (divisi_id?: string) => {
    setLoading(true)

    api.get("/department/", { params: { divisi_id } })
    .then((res: SuccessFetch<{ payload: DropdownDepartement[] }>) => { 
      setData(res.data.payload.map(item => ({ 
        label: item?.department_name, 
        value: String(item?.department_id)
      })))
    })
    .catch(() => setData([]))
    .finally(() => setLoading(false))
  }

  useEffect(() => {
    setLoading(true)

    api.get("/department/")
    .then((res: SuccessFetch<{ payload: DropdownDepartement[] }>) => { 
      setData(res.data.payload.map(item => ({ 
        label: item?.department_name, 
        value: String(item?.department_id)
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