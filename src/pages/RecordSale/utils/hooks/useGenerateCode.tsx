import moment from "moment"
import { useEffect, useState } from "react";
import { SuccessFetch } from "@/types";
import { useApi } from "@/utils";

interface codeType {
    next_code: string
}

export function useCodeInvoice(){
    const api = useApi();
    const [code, setCode] = useState<codeType | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        api.post('/invoice/generate-code', {trx_date: moment().format('YYYY-MM-DD')})
        .then((res: SuccessFetch<{payload: codeType}>) => {
            setCode(res.data.payload);
        }).catch(() => {
            setCode(null);
        }).finally(() => {
            setLoading(false);
        })

        return () => {
            setCode(code)
            setLoading(true)
        }
        // eslint-disable-next-line
    },[])

    return {code, loading}
}