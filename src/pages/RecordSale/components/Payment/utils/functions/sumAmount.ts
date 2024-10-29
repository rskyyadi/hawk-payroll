// Types
import { Type } from "../../types"

export function sumAmount(detail: Type[]): number {
  return detail.reduce((acc, item) => acc + item.amount, 0)
}