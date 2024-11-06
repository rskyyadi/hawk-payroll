// React
import { useContext, useEffect, useState } from "react"

// Contexts
import { DomainContext } from "@/contexts"

// Types
import type { SelectOption, SuccessFetch } from "@/types"

// Utils
import { useApi, useHandleAuth } from "@/utils"

export function useProductList(): {
  data: SelectOption[]
  isLoading: boolean
} {
  // Hooks
  const api = useApi()
  const [data, setData] = useState<SelectOption[]>([])
  const [isLoading, setLoading] = useState<boolean>(true)
  const { userTokenData } = useHandleAuth()
  const userToken = userTokenData()
  const subdomain = useContext(DomainContext)

  useEffect(() => {
    api.post(
      `/product/sohbylocation?location_id=${userToken!.location_id}`
    ).then((res: SuccessFetch<{
      payload: {
        product_barcode: string
        product_name: string
        product_sku: {
          sku: string
        }[]
      }[]
    }>) => {
      // Vars
      const payload = res.data.payload

      if (subdomain?.setting.barcode_type === 2) {
        return setData(payload.filter(item => {
          return item.product_sku.length
        }).map(item => {
          return {
            label: item.product_name,
            value: item.product_sku[0].sku
          }
        }))
      }

      setData(payload.map(item => {
        return {
          label: item.product_name,
          value: item.product_barcode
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
  }, [])

  return { data, isLoading }
}