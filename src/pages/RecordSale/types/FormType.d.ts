// Types
import type { ProductDetailType, SellerType, VendorType } from "."

export interface FormType {
  detail: ProductDetailType[]
  seller: SellerType[]
  vendor: VendorType[]
}