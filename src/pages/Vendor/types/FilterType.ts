import { PaginationData } from "@/components/navigations/PaginationData"
import { DataTypePagination } from "@/types"
import { ListType } from "./ListType"

export type FilterType = PaginationData & {
    location_id?: number | null
    onSuccess?: (paging: DataTypePagination<ListType>["pagination_data"]) => void
}