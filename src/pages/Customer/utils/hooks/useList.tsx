import { DataTypePagination, SuccessFetch } from "@/types";
import { useApi } from "@/utils";
import { useEffect, useState } from "react";
import { FilterType, ListType } from "../../types";

type ListData = {
    payload: {
        items: ListType[];
        pagination_data: {
            page: number,
            pages: number,
            size: number,
            total: number,
        }
    }
}

export function useList({  keyword, page, limit, onSuccess }: FilterType) {

    const api = useApi();
    const [data, setData] = useState<ListType[]>([]);
    const [paging, setPaging] = useState<
        DataTypePagination<ListType>["pagination_data"] & { limit: number }
    >()
    const [isLoading, setLoading] = useState(true);

    const params: { [key: string]: number | string | undefined } = {}
    if (page) params.page = page;
    // if (location_id) params.location_id = location_id;
    if (keyword) params.search = keyword;
    if (limit) params.limit = limit;

    useEffect(() => {
        api.get("/customer/all?", { params }).then((res: SuccessFetch<ListData>) => {
            console.log(res.data.payload.items);

            const data = res.data.payload.items ?? []
            const paging = res.data.payload.pagination_data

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
    }, [page, keyword, limit])

    return { data, isLoading, paging }
}