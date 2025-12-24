import { useEffect, useState } from "react"
import { useApi } from "@/utils"
import { SuccessFetch } from "@/types"
import { CoaList } from "@/types/CoaList"


interface DataType{
  payload: CoaList[]
  pagination_data: {
    total: number
    page: number
    size: number
    pages: number
  }
}

export function useCoaList() {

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

  const api = useApi()
  const [data, setData] = useState<DataType>(defaultValue)
  const [isLoading, setLoading] = useState(true)

  
  const fetchUrl = () => {
      return api.get("/spendmoney/coacheque")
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
        label: `${item.coa_code} - ${item.coa_name}`,
        value: item.coa_id.toString()
    })),
    refetch }
}

