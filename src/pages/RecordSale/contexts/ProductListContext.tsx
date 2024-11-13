// React
import { PropsWithChildren, createContext } from "react"

// Types
import type { ProductListType } from "../types"

// Utils
import { useProductList } from "@/pages/RecordSale/utils"

export const ProductListContext = createContext<{
  data: ProductListType[]
}>({
  data: []
})

export function ProductListProvider(params: PropsWithChildren<{}>): JSX.Element {
  // Hooks
  const { data, isLoading } = useProductList()

  if (isLoading) {
    return <div className="h-12 w-[700px] bg-gray-500 animate-pulse rounded-lg" />
  }

  return (
    <ProductListContext.Provider value={{ data }}>
      {params.children}
    </ProductListContext.Provider>
  )
}