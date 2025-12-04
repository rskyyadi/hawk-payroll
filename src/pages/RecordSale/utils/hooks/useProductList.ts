// React
import { useContext, useEffect, useState } from "react"

// Configs
import { envList } from "@/configs"

// Contexts
import { DomainContext } from "@/contexts"

// Types
import type { SuccessFetch } from "@/types"
import type { ProductListType } from "../../types"

// Utils
import { useApi, useHandleAuth } from "@/utils"

export function useProductList(): {
  data: ProductListType[]
  isLoading: boolean
} {
  // Hooks
  const api = useApi()
  const [data, setData] = useState<ProductListType[]>([])
  const [isLoading, setLoading] = useState<boolean>(true)
  const { userTokenData } = useHandleAuth()
  const userToken = userTokenData()
  const subdomain = useContext(DomainContext)

  useEffect(() => {
    api.post(
      `/product/sohbylocation?location_id=${userToken!.location_id}`
    ).then((res: SuccessFetch<{
      payload: {
        discount_value?: number
        mr_product_group_name: string
        product_barcode: string
        product_foto: string
        product_id: number
        product_name: string
        quantity_unit_sell_convention: number
        selling_distributor_price?: number
        selling_factory_price?: number
        selling_online_price?: number
        selling_price_retail?: number
        selling_special_arrangement_price?: number
        selling_wholesales_price?: number
        soh: number
        tax_id: number
        tax_name: string
        tax_rate: number
        unit_sell_measure_name: string
        mr_product_category_name: string
        product_sku: {
          product_sku_id: number
          sku: string
        }[]
      }[]
    }>) => {
      // Vars
      const payload = res.data.payload
      const isSku: boolean = subdomain?.setting.barcode_type === 2

      return setData(payload.filter(item => {
        if (isSku) {
          return item.product_sku.length
        }

        return true
      }).map(item => {
        return {
          ...item,
          discount_value: item.discount_value ?? 0,
          label: item.product_name,
          product_foto: `${envList.base_url_api}/getimage/?imgpath=${item.product_foto}`,
          selling_distributor_price: item.selling_distributor_price ?? 0,
          selling_factory_price: item.selling_factory_price ?? 0,
          selling_online_price: item.selling_online_price ?? 0,
          selling_price_retail: item.selling_price_retail ?? 0,
          selling_special_arrangement_price: item.selling_special_arrangement_price ?? 0,
          selling_wholesales_price: item.selling_wholesales_price ?? 0,
          value: isSku ? item.product_sku[0].sku : item.product_barcode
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