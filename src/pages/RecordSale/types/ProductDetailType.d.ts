export interface Type {
  product_barcode: string
  product_id: number
  product_name: string
  quantity_unit_sell_convention: number
  tax_id: number
  tax_name: string
  tax_rate: number
  unit_sell_measure_name: string
  mr_product_group_name: string
}
export interface ProductDetailType extends Type {
  discount_value: number
  price: number
  qty: number
  sku: string
  product_sku_id: number | null
}