// React
import { PropsWithChildren } from "react"

// Components
import { Loading } from "@/components"

// Contexts
import { DomainContext } from "."

// Utils
import { useDomainDetail } from "@/utils"

export function DomainProvider(params: PropsWithChildren<Record<string, unknown>>): JSX.Element {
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