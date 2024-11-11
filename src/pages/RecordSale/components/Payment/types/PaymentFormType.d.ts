// Types
import type { SellerType } from "@/pages/RecordSale/types"
import type { PaymentDetailType } from "../utils"

export interface Type extends PaymentDetailType {
  amount: number
  label: string
  trx: number
}

interface Seller extends SellerType {
  total_invoice: number
  sales_person: number
}

export interface PaymentFormType {
  card: Type[]
  totalPaid: number
}
export interface SubmitType {
  invoice: {
    approve_status: number
    sales_order_id: number
    trx_code: string
    customer_id: number
    promise_date: string
    location_id: number
    address: string
    memo: string
    transaction_date: string
    referensi: string
    delivery_no: number
    freight: number
    invoice_detail: {
      quantity_invoice: number
      product_id: number
      product_sku_id: number | null
      price_invoice: number
      discount: number
      total: number
      tax_id: number
    }[]
  }
  payment: {
    coa_id: number
    deposit_amount: number
    payment_amount: number
    cash_amount: number
    credit_card_amount: number
    debet_card_amount: number
    qris_amount: number
    emoney_amount: number
    evoucher_amount: number
    paid: number
    exchange: number
  }
  paymentcard: {
    card: Type[]
  }
  seller: {
    seller: Seller[]
  }
  vendor: {
    vendor: {
      total_invoice: number
      vendor_id: string
    }[];
  }
}