import { useEffect, useState } from "react"
import { useCoreApi } from "@/utils"
import { SuccessFetch } from "@/types"
import { FeatureList } from "@/pages/Feature/types/featureTypes"

export function useFeatureList() {

  const api = useCoreApi()
  const [data, setData] = useState<FeatureList[]>([])
  const [isLoading, setLoading] = useState(true)

  
  const fetchUrl = () => {
      return api.get("/payroll-fitur/get_all")
  }

  const fetchData = () => {
    setLoading(true)

    fetchUrl()
      .then((res: SuccessFetch<{ payload: FeatureList[]}>) => {
      setData(res.data.payload)
    })
    .catch(() => {
      setData([])
    }).finally(() => {
      setLoading(false)
    })
  }

  const refetch = () => fetchData()

  useEffect(() => {
    fetchData()

    return () => {
      setData([])
      setLoading(true)
    }

    // eslint-disable-next-line
  }, [])

  return { 
        data, 
        isLoading, 
        refetch,
        dropdown: data.map((item) => ({ 
            value: item.payroll_fitur_id?.toString(), 
            label: item.payroll_fitur_name 
        })) 
    }
}

