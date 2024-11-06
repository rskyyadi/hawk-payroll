import { PaginationData } from "@/components/navigations/PaginationData"

export type FilterType = PaginationData & {
    fromDate?: string
    toDate?: string
}