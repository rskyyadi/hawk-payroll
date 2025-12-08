export interface PersonalList {
  photo: string
  employee_id: number | null
  employee_code: string
  employee_name: string
  empoyee_name: string
  empcode: string
  handphone: string
  department_name: string
  divisi_name: string
  job_position_name: string
  location_name: string
  Customer_Foto?: string
  Employee_Foto?: string
  username: string
  account: string
  passwd: string
  confirm_passwd: string
  Confirm_Passwd: string
  is_deleted?: boolean

  nomor: string
  religion_name: string
  email: string
  country_name: string
  province_name: string
  regency_name: string
  subdistrict_name: string
  village_name: string
  address: string
  gender: string
  employee_status_name: string
  bank_name: string
  account_number: string
  branch: string
}

export interface ColumnConfigType {
    module: string
    column_code: string
    column_name: string
    column_status: boolean
}

export interface FilterColumnType{
    nomorNationalId: boolean | undefined
    religion: boolean | undefined
    handphone: boolean | undefined
    email: boolean | undefined

    country: boolean | undefined
    province: boolean | undefined
    regency: boolean | undefined
    subdistrict: boolean | undefined
    village: boolean | undefined
    address: boolean | undefined

    departement: boolean | undefined
    divisi: boolean | undefined
    gender: boolean | undefined
    employeeStatus: boolean | undefined

    bank: boolean | undefined
    branch: boolean | undefined
    accountBankName: boolean | undefined
}