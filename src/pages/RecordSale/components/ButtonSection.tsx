// Types
import type { ListType } from "../types"

export function ButtonSection(params: ListType): JSX.Element {
  // Vars
  const Icon = params.icon

  return (
    <div className="h-full bg-white p-3 flex flex-col items-center">
      <Icon size={44} />
      <div className="text-center text-xs">{params.label}</div>
    </div>
  )
}