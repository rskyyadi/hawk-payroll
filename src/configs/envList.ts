export const envList: {
  base_url_api: string | undefined
  api_url: string | undefined
} = {
  base_url_api: import.meta.env.VITE_BASE_URL_API,
  api_url: import.meta.env.VITE_BASE_URL
}