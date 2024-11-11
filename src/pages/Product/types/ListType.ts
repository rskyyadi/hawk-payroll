export type ListType = {
    yearly_soh_id: number
    location_id: number
    company_code: string
    soh: number
    product_id: number
    product_barcode: string
    product_name: string
    mr_product_group_id: number
    product_picture: ProductPicture[]
    mr_unit_id: number
    mr_unit_name: string
    mr_unit_code: string
    selling_price: number
    stokin: number
    stokout: number
  }
  
  export type ProductPicture = {
    product_picture_id: number
    path: string
    product_picture_name: string
    product_picture_code: string
    description: string
  }
  