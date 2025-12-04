import { CustomerType } from "@/pages/RecordSale/types";
import { SuccessFetch } from "@/types";
import { useApi } from "@/utils";
import { useEffect, useState } from "react";

export function useListCustomerByLocation({ 
    location_id, 
}: {
    location_id: number
}) {
    const api = useApi();
    const [data, setData] = useState<CustomerType[]>([]);
    const [isLoading, setLoading] = useState(true)

    const fetchUrl = () => {
        return api.get("/customer/customerbylocation?", { params: { location_id: location_id } })
    }

    const fetchData = () => {
        setLoading(true);

        fetchUrl().then((res: SuccessFetch<{ payload: CustomerType[] }>) => {
            setData(res.data.payload);
        }).catch(() => {
            setData([]);
        }).finally(() => {
            setLoading(false);
        });
    }

    const refetch = () => fetchData();

    useEffect(() => {
        fetchData();

        return () => {
            setData([]);
            setLoading(true);
        }
        // eslint-disable-next-line
    }, [location_id]);

    return { data, isLoading, refetch }
}
