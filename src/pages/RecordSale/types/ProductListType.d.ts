// Types
import type { SelectOption } from "@/types"

export interface ProductListType extends SelectOption {
  discount_value: number
  mr_product_group_name: string
  product_barcode: string
  product_foto: string
  product_id: number
  product_name: string
  quantity_unit_sell_convention: number
  selling_distributor_price: number
  selling_factory_price: number
  selling_online_price: number
  selling_price_retail: number
  selling_special_arrangement_price: number
  selling_wholesales_price: number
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
}