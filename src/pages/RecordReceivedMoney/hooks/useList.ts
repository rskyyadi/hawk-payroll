import { FilterPaginationType, SuccessFetch } from "@/types"
import { RecordSpendMoneyType } from "../types"
import { useApi } from "@/utils"
import { useEffect, useState } from "react"


interface Response {
    payload: RecordSpendMoneyType[]
    pagination_data: {
        total: number
        page: number
        size: number
        pages: number
    }
}

interface FilteredParams extends FilterPaginationType {
    location_id?: number,
    start_date?: string,
    end_date?: string
    onSuccess?: (paging: Response["pagination_data"]) => void
}

export function useList({ 
    page, 
    keyword, 
    limit, 
    location_id, 
    start_date, 
    end_date, 
    onSuccess 
}: FilteredParams) {

    const api = useApi()
    const [data, setData] = useState<RecordSpendMoneyType[]>([])
    const [paging, setPaging] = useState<
        Response["pagination_data"] & { limit: number }
    >()
    const [isLoading, setLoading] = useState(true)

    const params: { [key: string]: number | string | undefined } = {};
    if (page) params.page = page;
    if (keyword) params.keyword = keyword;
    if (limit) params.limit = limit;
    if (location_id) params.location_id = location_id;
    if (start_date) params.start_date = start_date;
    if (end_date) params.end_date = end_date;

    const fetchingData = () => api.get("/receivemoney/shop-receivemoney", { params })
    const fetchData = () => {
        setLoading(true)

        fetchingData()
            .then((res: SuccessFetch<Response>) => {
                const data = res.data.payload ?? []
                const paging = res.data.pagination_data

                setData(data)
                setPaging({ ...paging, limit: limit })
                onSuccess?.(paging)
            })
            .catch(() => setData([]))
            .finally(() => setLoading(false))
    }
    const refetch = () => fetchData()

    useEffect(() => {
        fetchData()

        return () => {
            setData([])
            setLoading(true)
        }

        // eslint-disable-next-line
    }, [page, keyword, limit, location_id, start_date, end_date])

    return { 
        data, 
        isLoading, 
        refetch, 
        paging 
    }
}