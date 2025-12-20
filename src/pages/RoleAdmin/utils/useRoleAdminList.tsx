import { useEffect, useState } from "react"
import { RoleAdminList } from "../types/roleAdmin"
import { useCoreApi } from "@/utils"
import { SuccessFetch } from "@/types"


interface DataType{
  payload: RoleAdminList[]
  pagination_data: {
    total: number
    page: number
    size: number
    pages: number
  }
}

export function useRoleAdminList() {

   // Vars
   const defaultValue = {
    payload: [],
    pagination_data: {
      page: 0,
      pages: 0,
      size: 0,
      total: 0
    }
  }

  const api = useCoreApi()
  const [data, setData] = useState<DataType>(defaultValue)
  const [isLoading, setLoading] = useState(true)

  
  const fetchUrl = () => {
      return api.get("/payroll-role/get_all")
  }

  const fetchData = () => {
    setLoading(true)

    fetchUrl()
    // .then((res: SuccessFetch<{ payload: DataType }>) => {
      .then((res: SuccessFetch<DataType>) => {
      setData(res.data)
    })
    .catch(() => {
      setData(defaultValue)
    }).finally(() => {
      setLoading(false)
    })
  }

  const refetch = () => fetchData()

  useEffect(() => {
    fetchData()

    return () => {
      setData(defaultValue)
      setLoading(true)
    }

    // eslint-disable-next-line
  }, [])

  return { data, isLoading, refetch }
}

