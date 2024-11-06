export const envList: {
  base_url_api: string | undefined
  erp_url: string | undefined
} = {
  base_url_api: import.meta.env.VITE_BASE_URL_API,
  erp_url: import.meta.env.VITE_ERP_URL
}