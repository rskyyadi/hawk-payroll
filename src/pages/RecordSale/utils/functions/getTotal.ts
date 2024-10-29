export function getDiscountAmount(
  subtotal: number,
  discount: number
) {
  return subtotal * discount / 100
}

export function getSubTotal(
  price: number,
  qty: number
) {
  return price * qty
}

export function getTaxAmount(
  subtotal: number,
  tax_rate: number
) {
  return subtotal * tax_rate / 100
}

export function getTotal(
  price: number,
  qty: number,
  discount: number,
  tax_rate: number
): number {
  // Vars
  const subtotal = getSubTotal(price, qty)
  const discountAmount = getDiscountAmount(subtotal, discount)
  const tax = getTaxAmount((subtotal - discountAmount), tax_rate)

  return subtotal - discountAmount + tax
}