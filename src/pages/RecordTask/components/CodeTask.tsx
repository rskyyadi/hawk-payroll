import { today } from "@/utils"
import { useFormContext, useWatch } from "react-hook-form"
import { useTaskCode } from "../hooks"
import { TaskType } from "../types"

export const CodeTask = ({ isEdit }: { isEdit: boolean }) => {
  const { control, formState, setValue } = useFormContext<TaskType>()
  const transaction_date = today()
  const [trx_code, date_start] = useWatch({
    control,
    name: ["trx_code", "date_start"]
  })

  useTaskCode({
    key: formState.submitCount?.toString() ?? "",
    trx_date: date_start,
    onSuccess: (data) => {
      setTimeout(() => setValue("trx_code", data), 1000)
    },
    enabled: !trx_code && !isEdit && Boolean(transaction_date)
  })

  return <div>{trx_code}</div>
}
