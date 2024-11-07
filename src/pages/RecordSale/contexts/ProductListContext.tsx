// React
import { PropsWithChildren, createContext } from "react"

// Types
import type { ProductListType } from "../types"

// Utils
import { useProductList } from "@/pages/RecordSale/utils"

export const ProductListContext = createContext<{
  data: ProductListType[]
  isLoading: boolean
}>({
  data: [],
  isLoading: false
})

export function ProductListProvider(params: PropsWithChildren<{}>): JSX.Element {
  // Hooks
  const { data, isLoading } = useProductList()

  return (
    <ProductListContext.Provider value={{ data, isLoading }}>
      {params.children}
    </ProductListContext.Provider>
  )
}