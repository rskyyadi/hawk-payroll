// React
import { createContext } from "react"

// Types
import type { ProductDetailType } from "../types"

export const DetailContext = createContext<{
  data: ProductDetailType
  index: number
  onDelete: () => void
  onUpdate: (value: ProductDetailType) => void
}>({
  index: 0,
  data: {
    discount_value: 0,
    mr_product_group_name: "",
    sku: "",
    tax_id: 0,
    tax_name: "",
    tax_rate: 0,
    unit_sell_measure_name: "",
    product_barcode: "",
    product_id: 0,
    product_name: "",
    product_sku_id: null,
    qty: 0,
    quantity_unit_sell_convention: 0,
    price: 0
  },
  onDelete() {},
  onUpdate(_value) {}
})