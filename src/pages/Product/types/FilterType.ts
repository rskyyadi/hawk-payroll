import { PaginationData } from "@/components/navigations/PaginationData"

export type FilterType = Pick<PaginationData, 'keyword' | 'page' | 'limit'> & {
    fromDate?: string
    toDate?: string
    product_group_id: number | null
    search: string
}