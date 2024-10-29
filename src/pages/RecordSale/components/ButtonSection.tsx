// Types
import type { ListType } from "../types"

// Types
interface Type extends ListType {
  onClick?: () => void
}

export function ButtonSection(params: Type): JSX.Element {
  // Vars
  const Icon = params.icon

  return (
    <div
      className={`h-full bg-white p-3 flex flex-col items-center ${params.onClick && "cursor-pointer"}`}
      onClick={params.onClick}
    >
      <Icon size={44} />
      <div className="text-center text-xs">{params.label}</div>
    </div>
  )
}