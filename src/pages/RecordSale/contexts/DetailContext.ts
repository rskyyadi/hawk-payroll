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
    tax_id: 0,
    tax_name: "",
    tax_rate: 0,
    unit_sell_measure_name: "",
    product_barcode: "",
    product_id: 0,
    product_name: "",
    qty: 0,
    selling_distributor_price: 0,
    selling_factory_price: 0,
    selling_online_price: 0,
    selling_price_retail: 0,
    selling_special_arrangement_price: 0,
    selling_wholesales_price: 0
  },
  onDelete() {},
  onUpdate(_value) {}
})