import { defaultValue, useApi } from "@/utils";
import { useEffect, useState } from "react";
import { FilterType, ListType } from "../../types";
import { DataTypePagination, SuccessFetch } from "@/types";


export function useList({ fromDate, toDate, keyword, page, limit }: FilterType) { 
   
    const api = useApi();
    const [data, setData] = useState<DataTypePagination<ListType>>(defaultValue);
    const [isLoading, setLoading] = useState(true);

    const params: { [key: string]: number | string | undefined } = {}
    if (page) params.page = page;
    if (fromDate) params.start_date = fromDate;
    if (toDate) params.end_date = toDate;
    if (keyword) params.search = keyword;
    if (limit) params.limit = limit;

    useEffect(() => {
        api.get("/shop-register/sales?", { params }).then((res: SuccessFetch<DataTypePagination<ListType>>) => {
            setData(res.data);
        }).catch(() => {
            setData(defaultValue);
        }).finally(() => {
            setLoading(false);
        })

        return () => {
            setData(defaultValue);
            setLoading(true);
        }

          // eslint-disable-next-line
    }, [page, fromDate, toDate, keyword, limit])

    return { data, isLoading }
}