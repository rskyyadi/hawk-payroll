import { PaginationData } from "@/components/navigations/PaginationData"
import { DataTypePagination } from "@/types"
import { ListType } from "./ListType"

export type FilterType = PaginationData & {
    product_group_id?: number | null
    sort?: string
    onSuccess?: (paging: DataTypePagination<ListType>["pagination_data"]) => void
}