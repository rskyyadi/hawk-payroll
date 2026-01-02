export interface CompanyType {
  company_code: string
  company_name: string
  subdomain: string
  finance_year: string
  methode_avg_price: string
  barcode_type: string
  period_adjustment: string
  country_id: string
  province_id: string
  regency_id: string
  subdistrict_id: string
  village_id: string
  address: string
  email: string
  phone: string
  mobile_phone: string
  website: string
  country_name?: string
  province_name?: string
  regency_name?: string
  subdistrict_name?: string
  village_name?: string
  tax?: number | null
  logo_path?: string | null
}
