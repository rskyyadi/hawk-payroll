// React
import { PropsWithChildren } from "react"

export function RightLayout(params: PropsWithChildren<{}>): JSX.Element {
  return (
    <div className="menu bg-black min-h-full w-52 p-4 flex flex-col gap-3">
      <div className="pb-1 border-b rounded-none font-bold text-center text-white text-xs">TODAY: 17 SEPTERMBER 2024</div>
      {params.children}
    </div>
  )
}