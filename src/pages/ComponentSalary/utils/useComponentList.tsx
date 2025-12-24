import { useEffect, useState } from "react"
import { useCoreApi } from "@/utils"
import { SuccessFetch } from "@/types"
import { ComponentSalaryList } from "../types/ComponentSalaryTypes"
import { getTypeLabel } from "./typeOption"


interface DataType{
  payload: ComponentSalaryList[]
  pagination_data: {
    total: number
    page: number
    size: number
    pages: number
  }
}

export function useComponentList() {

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
      return api.get("/payroll-component/get_all")
  }

  const fetchData = () => {
    setLoading(true)

    fetchUrl()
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

  return { 
    data,
    isLoading, 
    dropdown: data.payload?.map((item) => ({
        ...item,
        label: `${item.payroll_component_code} - ${item.payroll_component_name} (${getTypeLabel(String(item.payroll_type))})`,
        value: item.payroll_component_id.toString()
    })),
    refetch }
}

