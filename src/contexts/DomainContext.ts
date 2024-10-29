// React
import { createContext } from "react"

// Types
import type { DomainType } from "@/types"

export const DomainContext = createContext<DomainType | null>(null)