// React
import { createContext } from "react"

// Utils
import { useList } from "../utils"

export const ListContext = createContext<ReturnType<typeof useList>>({
  data: [],
  isLoading: false,
  paging: {
    limit: 0,
    page: 0,
    pages: 0,
    size: 0,
    total: 0
  },
  refetch() {}
})