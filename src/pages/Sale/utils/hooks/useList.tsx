import { DataTypePagination, SuccessFetch } from "@/types";
import { useApi } from "@/utils";
import { useEffect, useState } from "react";
import { FilterType, ListType } from "../../types";
import { APPROVE_STATUS } from "../../vars";

export function useList({ fromDate, toDate, keyword, page, limit, invoice_status, approve_status, onSuccess }: FilterType) {
    const api = useApi();
    const [data, setData] = useState<ListType[]>([]);
    const [paging, setPaging] = useState<DataTypePagination<ListType>["pagination_data"] & { limit: number }>()
    const [isLoading, setLoading] = useState(true);

    const params: { [key: string]: number | string | undefined } = {}
    if (page) params.page = page;
    if (fromDate) params.start_date = fromDate;
    if (toDate) params.end_date = toDate;
    if (invoice_status) params.invoice_status = invoice_status;
    if (keyword) params.search = keyword;
    if (limit) params.limit = limit;
    if (approve_status) params.approve_status = approve_status === APPROVE_STATUS.ALL.toString() ? undefined : approve_status;

    const refetch = () => {
        setLoading(true);

        api.get("/shop-register/sales?", { params }).then((res: SuccessFetch<DataTypePagination<ListType>>) => {
            const data = res.data.payload ?? []
            const paging = res.data.pagination_data

            setData(data)
            setPaging({ ...paging, limit: limit })
            onSuccess?.(paging)

        }).catch(() => {
            setData([]);
        }).finally(() => {
            setLoading(false);
        })
    }

    useEffect(() => {
        refetch()
        return () => {
            setData([]);
            setLoading(true);
        }

        // eslint-disable-next-line
    }, [page, fromDate, toDate, invoice_status, approve_status, keyword, limit])

    return { data, isLoading, paging, refetch }
}