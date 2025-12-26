import { useCoreApi } from "@/utils";
import { useEffect, useState } from "react";

export type SuccessFetch = {
    status: string;
    responseStatus: number;
    message: string;
    payload: {
        trx_code:string
    };
};

export function useSalaryId(date:string) {
    const api = useCoreApi()
    const [code, setCode] = useState("")
    
    const fetchData = () => {
        api.get(`/payroll-transaction-create-salary/generate-trx-code?transaction_date=${date}`)
        .then((res) => {
            const response: SuccessFetch = res.data;
            setCode(response.payload.trx_code)
        })
        .catch(() => {
            setCode("");
        })
    }

    useEffect(()=>{
        fetchData()
        // eslint-disable-next-line
    },[])

    return{
        code
    }
}