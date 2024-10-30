// Third-Party Libraries
import toast from "react-hot-toast"

export function insufficient(): void {
  toast.error("Insufficient Payment Amount")
}