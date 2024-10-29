import { Button, Select } from "@/components"
import { PaginationData } from "@/components/navigations/PaginationData"
import { useHandleAuth } from "@/utils"
import { useState } from "react"
import { useNavigate } from "react-router"
import { TableTaskList } from "./components/Tables/TaskList/TableTaskList"
import { useTaskList } from "./hooks/useTaskList"
import { FilterTask } from "./types/FilterTask"
import { TASK_STATUS_DROPDOWN } from "./vars/taskStatus"

export default function RecordTask() {
  const handleAuth = useHandleAuth()
  const navigate = useNavigate()
  const token = handleAuth.userTokenData()
  const [pagination, setPagination] = useState<FilterTask>({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
    size: 0,
    keyword: "",
    task_status: "1",
    priority: undefined,
    employee_id: token?.user_id ? token?.user_id.toString() : undefined,
    location_id: token?.location_id ? token?.location_id.toString() : undefined
  })

  const tasks = useTaskList({
    params: pagination,
    onSuccess: (data) => {
      setPagination({
        ...pagination,
        total: data.total,
        pages: data.pages,
        size: data.size
      })
    }
  })

  const onClickCreateTask = () => {
    navigate("/transaction/record-task/create")
  }

  return (
    <section className="p-3">
      <section className="flex justify-between items-center my-3">
        <section className="w-1/4 flex justify-start items-start gap-x-3">
          <Select
            className="max-w-[200px]"
            placeholder="Select Status"
            options={TASK_STATUS_DROPDOWN}
            value={
              pagination.task_status
                ? TASK_STATUS_DROPDOWN.find(
                    (item) => item.value === pagination.task_status
                  )
                : null
            }
            onChange={(e) => {
              if (e?.value) {
                setPagination({ ...pagination, task_status: e?.value, page: 1 })
              }
            }}
          />
        </section>
        <Button className="bg-primary" onClick={onClickCreateTask}>
          CREATE NEW TASK
        </Button>
      </section>

      <TableTaskList tasks={tasks} />

      <div className="mt-5">
        <PaginationData
          data={{
            pagination_data: {
              size: tasks.paging?.size ?? 1
            }
          }}
          pagination={pagination}
          setPagination={setPagination}
        />
      </div>
    </section>
  )
}
