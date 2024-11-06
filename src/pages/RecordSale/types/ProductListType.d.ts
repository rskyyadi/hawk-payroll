// Types
import type { SelectOption } from "@/types"

export interface ProductListType extends SelectOption {
  product_foto: string
  mr_product_group_name: string
  selling_distributor_price: number
  selling_factory_price: number
  selling_online_price: number
  selling_price_retail: number
  selling_special_arrangement_price: number
  selling_wholesales_price: number
  soh: number
  quantity_unit_sell_convention: number
}