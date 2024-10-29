// Types
import type { ProductDetailType } from "../../types"

// Utils
import { getDiscountAmount, getSubTotal, getTaxAmount, getTotal } from "."

export function sumOrder(items: ProductDetailType[]) {
  return items.reduce((acc, item): {
    discount: number
    price: number
    qty: number
    tax: number
    total: number
  } => {
    // Vars
    const subtotal = getSubTotal(item.selling_price_retail, item.qty)
    const discountAmount = getDiscountAmount(subtotal, item.discount_value)
    const tax = getTaxAmount((subtotal - discountAmount), item.tax_rate)
    const totalPrice = getTotal(item.selling_price_retail, item.qty, item.discount_value, item.tax_rate)

    return {
      discount: acc.discount + discountAmount,
      price: acc.price + subtotal,
      qty: acc.qty + item.qty,
      tax: acc.tax + tax,
      total: acc.total + totalPrice
    }
  }, {
    discount: 0,
    price: 0,
    qty: 0,
    tax: 0,
    total: 0
  })
}