import { DataTypePagination, SuccessFetch } from "@/types";
import { useApi } from "@/utils";
import { useEffect, useState } from "react";
import { FilterType, ListType } from "../../types";


export function useList({ location_id , keyword, page, limit, onSuccess }: FilterType) {

    const api = useApi();
    const [data, setData] = useState<ListType[]>([]);
    const [paging, setPaging] = useState<
        DataTypePagination<ListType>["pagination_data"] & { limit: number }
    >()
    const [isLoading, setLoading] = useState(true);

    const params: { [key: string]: number | string | undefined } = {}
    if (page) params.page = page;
    if (location_id) params.location_id = location_id;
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
    }, [page, location_id,keyword, limit])

    return { data, isLoading, paging }
}