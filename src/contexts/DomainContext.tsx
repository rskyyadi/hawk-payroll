// React
import { PropsWithChildren, createContext } from "react"

// Components
import { Loading } from "@/components"

// Types
import type { DomainType } from "@/types"

// Utils
import { useDomainDetail } from "@/utils"

export const DomainContext = createContext<DomainType | null>(null)

export function DomainProvider(params: PropsWithChildren<{}>): JSX.Element {
  // Hooks
  const { data, isLoading } = useDomainDetail()

  if (isLoading) {
    return (
      <div className="min-h-svh flex flex-col justify-center items-center">
        <Loading loading />
      </div>
    )
  }

  return <DomainContext.Provider value={data}>{params.children}</DomainContext.Provider>
}