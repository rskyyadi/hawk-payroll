export interface Type {
  discount_value: number
  product_barcode: string
  product_id: number
  product_name: string
  tax_id: number
  tax_name: string
  tax_rate: number
  unit_sell_measure_name: string
}
export interface ProductDetailType extends Type {
  qty: number
  selling_distributor_price: number
  selling_factory_price: number
  selling_online_price: number
  selling_price_retail: number
  selling_special_arrangement_price: number
  selling_wholesales_price: number
}