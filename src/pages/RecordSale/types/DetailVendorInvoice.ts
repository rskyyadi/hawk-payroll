export type DetailVendorInvoice = {
  seller: Seller[]
  vendor: VendorElement[]
}

type Seller = {
  invoice_seller_id: number
  employee: Employee
  total_invoice: number
  sales_person: number
}

type Employee = {
  employee_id: number
  employee_code: string
  employee_name: string
}

type VendorElement = {
  invoice_vendor_id: number
  vendor: Vendor
  total_invoice: number
}

type Vendor = {
  vendor_name: string
  vendor_id: number
  vendor_code: string
}
