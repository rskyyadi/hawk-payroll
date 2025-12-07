import { FilterPaginationType, SuccessFetch } from "@/types"
import { RegisterDateType } from "../types"
import { useApi, useHandleAuth } from "@/utils"
import { useEffect, useState } from "react"

type Response = {
    payload: {
        beginingbalance: number
        currentbalance: number
        data_register: RegisterDateType[]
        pagination: {
            total: number
            page: number
            size: number
            pages: number
        }
    }
}

interface FilteredParams extends FilterPaginationType {
    CoaID?: string,
    dateFrom?: string,
    dateTo?: string
    onSuccess?: (paging: Response["payload"]["pagination"]) => void
}

export function useList({
    page,
    keyword,
    limit,
    CoaID,
    dateFrom,
    dateTo,
    onSuccess
}: FilteredParams) {

    const api = useApi()
    const handleAuth = useHandleAuth()
    const token = handleAuth.userTokenData()

    const [data, setData] = useState<Omit<Response["payload"], "pagination">>({
        beginingbalance: 0,
        currentbalance: 0,
        data_register: []
    })



    const [paging, setPaging] = useState<
        Response["payload"]["pagination"] & { limit: number }
    >()
    const [isLoading, setLoading] = useState(true)

    const fetchingData = () => api.postForm(`/regbydatarange/shop-finance-register?page=${page}&limit=${limit}`, {
        CoaID: CoaID ?? 0,
        StartDate: dateFrom,
        EndDate: dateTo,
        Location_id: token?.location_id
    })
    const fetchData = () => {
        setLoading(true)

        fetchingData()
            .then((res: SuccessFetch<Response>) => {
                const data = res.data.payload
                const paging = res.data.payload.pagination

                setData({
                    beginingbalance: data.beginingbalance,
                    currentbalance: data.currentbalance,
                    data_register: data.data_register?.map(item => ({
                        ...item,
                        checked: false
                    })) ?? []
                })


                setPaging({ ...paging, limit: limit })
                onSuccess?.(paging)
            })
            .catch(() => setData({
                beginingbalance: 0,
                currentbalance: 0,
                data_register: []
            }))
            .finally(() => setLoading(false))
    }
    const refetch = () => fetchData()

    useEffect(() => {
        fetchData()

        return () => {
            setData({
                beginingbalance: 0,
                currentbalance: 0,
                data_register: []
            })
            setLoading(true)
        }

        // eslint-disable-next-line
    }, [page, keyword, limit, CoaID, dateFrom, dateTo])

    return {
        data,
        isLoading,
        refetch,
        paging,
        setData
    }
}