export type CoaList = {
  coa_id: number
  group_coa_code: string
  coa_code: string
  coa_name: string
  group_coa_id: number
  group_coa_name: string
  account_type_id: number | null
  parent_id: number
  coa_level: number
  header_level: number
  normal_pos: number
  cheque_coa: boolean,
  budget_coa: boolean,
  note: string
  account_type_name: string | null
  opening_balance: number | null
  report_type: number
  report_type_name: string
  company_code: string
}