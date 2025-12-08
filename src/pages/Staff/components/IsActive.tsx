import { Fragment} from "react"
import { PersonalList } from "../types"
import { useApi } from "@/utils"
import toast from "react-hot-toast"
import { Toggle } from "@/components"


export function IsActive(props: {
    id: PersonalList
    refetch?: () => void
    permission?: boolean
}) {
    const api = useApi()
    const onSubmit = (value: PersonalList) => {
        return new Promise<void>((resolve) => {
            toast.promise(
                api.put("/employee/changestatus", { employee_id: value.employee_id, employeedel: !value.is_deleted }),
                {
                    loading: "Loading...",
                    success: (res) => res.data.message,
                    error: (err) => err.response.data.message ?? err.response.message
                }
            )
            .then(() => props?.refetch && props.refetch())
            .catch(() => {})
            .finally(resolve)
        })
    }

    return (
        <Fragment>
            <Toggle permission={"CR015"} isChecked={props.id.is_deleted} onClick={() => onSubmit(props.id)} className="toggle-xs" />
        </Fragment>
    )
}