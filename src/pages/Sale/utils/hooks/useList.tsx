import { DataTypePagination, SuccessFetch } from "@/types";
import { useApi } from "@/utils";
import { useEffect, useState } from "react";
import { FilterType, ListType } from "../../types";


export function useList({ fromDate, toDate,invoice_status , keyword, page, limit, onSuccess }: FilterType) {

    const api = useApi();
    const [data, setData] = useState<ListType[]>([]);
    const [paging, setPaging] = useState<
        DataTypePagination<ListType>["pagination_data"] & { limit: number }
    >()
    const [isLoading, setLoading] = useState(true);

    const params: { [key: string]: number | string | undefined } = {}
    if (page) params.page = page;
    if (fromDate) params.start_date = fromDate;
    if (toDate) params.end_date = toDate;
    if (invoice_status) params.invoice_status = invoice_status;
    if (keyword) params.search = keyword;
    if (limit) params.limit = limit;

    useEffect(() => {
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

        return () => {
            setData([]);
            setLoading(true);
        }

        // eslint-disable-next-line
    }, [page, fromDate, toDate, invoice_status,keyword, limit])

    return { data, isLoading, paging }
}