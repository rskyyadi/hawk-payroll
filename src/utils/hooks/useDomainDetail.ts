// React
import { useEffect, useState } from "react"

// Third-Party Libraries
import axios from "axios"
import toast from "react-hot-toast"

// Types
import type { DomainType, SuccessFetch } from "@/types"

// Utils
import { getBasenamePath } from "@/utils"
import { envList } from "@/configs"

export function useDomainDetail(): {
  data: DomainType | null,
  isLoading: boolean
} {
  // Hooks
  const { basename } = getBasenamePath()
  const [data, setData] = useState<DomainType | null>(null)
  const [isLoading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    if (basename !== "/") {
      setLoading(true)

      axios.get(
        `${envList.base_url_api}/companies/subdomain${basename}`,
        {
          headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
          }
        }
      ).then((res: SuccessFetch<{
        payload: DomainType
      }>) => {
        setData(res.data.payload)
      }).catch(() => {
        toast.error("Subdomain is not registered")
        location.replace("/")
      }).finally(() => {
        setLoading(false)
      })
    }

    return () => {
      setData(null)
      setLoading(false)
    }

    // eslint-disable-next-line
  }, [])

  return { data, isLoading }
}