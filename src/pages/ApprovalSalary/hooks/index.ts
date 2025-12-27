// React
import { useCoreApi } from "@/utils"
import { useEffect, useState } from "react"
import { ListApprovalPayroll } from "../types"
import { SuccessFetch } from "@/types"


export function useList({ approve_status } : {approve_status?: string}) {

  // Hooks
  const api = useCoreApi()
  const [data, setData] = useState<ListApprovalPayroll[]>([])
  const [isLoading, setLoading] = useState(true)

  const params: { [key: string]: number | string | undefined } = {};
  if (approve_status) params.approve_status = approve_status;

  function refetch() {
    setLoading(true)

    api.get("/payroll-transaction-create-salary/data-by-approve-status", { params }).then((res: SuccessFetch<{
      payload: ListApprovalPayroll[]
    }>) => {
      setData( res.data.payload )
    }).catch(() => {
      setData([])
    }).finally(() => {
      setLoading(false)
    })
  }

  useEffect(() => {
    refetch()
  
    return () => {
      setData([])
      setLoading(true)
    }

    // eslint-disable-next-line
  }, [ approve_status ])

  

  return { data, isLoading, refetch }
}