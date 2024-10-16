// React
import { ButtonHTMLAttributes, DetailedHTMLProps } from "react"

export interface CommandType
  extends DetailedHTMLProps<
    ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  actiontype:
    | "attachment"
    | "delete"
    | "email"
    | "export"
    | "help"
    | "journal"
    | "print"
    | "save"
    | "advanced"
  loading?: "true" | undefined
  permission?: string
}
