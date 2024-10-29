// React
import { useEffect, useState } from "react"

// Utils
import { useApi } from "@/utils"

// Types
import type { SelectOption, SuccessFetch } from "@/types"

export const useCountryList = (): {
  data: SelectOption[],
  isLoading: boolean
} => {
  // Hooks
  const api = useApi()
  const [data, setData] = useState<SelectOption[]>([])
  const [isLoading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    api.get(
      "/countries/"
    ).then((res: SuccessFetch<{
      payload: {
        country_id: number
        country_name: string
      }[]
    }>) => {
      setData(res.data.payload.map(item => {
        return {
          label: item.country_name,
          value: item.country_id.toString()
        }
      }))
    }).catch(() => {
      setData([])
    }).finally(() => {
      setLoading(false)
    })

    return () => {
      setData([])
      setLoading(true)
    }

    // eslint-disable-next-line
  }, [])

  return { data, isLoading }
}