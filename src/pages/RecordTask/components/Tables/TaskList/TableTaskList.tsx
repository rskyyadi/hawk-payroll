import {
  // ActionButton,
  BaseTable,
  Button,
  Loading,
  TableNumber
} from "@/components"
import { useTaskList } from "@/pages/RecordTask/hooks/useTaskList"
// import { TaskList } from "@/pages/RecordTask/types/Task"
import { TASK_PRIORITY } from "@/pages/RecordTask/vars/taskPriority"
import { TASK_STATUS } from "@/pages/RecordTask/vars/taskStatus"
// import { useToggle } from "@/utils"
import moment from "moment"
// import { useState } from "react"
import { IoSendSharp } from "react-icons/io5"
import { useNavigate } from "react-router-dom"

type TableTaskListProps = {
  tasks: ReturnType<typeof useTaskList>
}

export const TableTaskList = ({ tasks }: TableTaskListProps) => {
  const navigate = useNavigate()
  // const modalDelete = useToggle(false)
  // const [deleteData, setDeleteData] = useState<TaskList>({} as TaskList)

  return (
    <div className="overflow-x-auto">
      <BaseTable>
        <thead className="uppercase">
          <tr>
            <th>NO</th>
            <th colSpan={2}>Task Id</th>
            <th>Departement</th>
            <th>Date</th>
            <th>%</th>
            <th>Subject</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Owner Task</th>
          </tr>
        </thead>

        <tbody>
          {tasks.data?.length && !tasks.isLoading ? (
            tasks.data.map((item, key) => {
              return (
                <tr key={key}>
                  <td>
                    {TableNumber({
                      index: key,
                      dataLength: tasks.paging?.limit ?? 5,
                      pageCurrent: tasks.paging?.page ?? 1,
                      limit: tasks.paging?.size ?? 1,
                      totalData: tasks.paging?.total ?? 0
                    })}
                  </td>
                  <td className="text-center px-0">
                    <Button
                      size="xs"
                      color="ghost"
                      onClick={() => {
                        navigate(
                          `/transaction/record-task/edit/${item.task_id}`
                        )
                      }}>
                      <IoSendSharp className="size-4" />
                    </Button>
                  </td>
                  <td> {item.trx_code} </td>
                  <td>{item.department_name}</td>
                  <td>{moment(item.date_end).format("DD/MM/YYYY")}</td>
                  <td className="text-right">
                    {parseFloat(item.progress?.toString() ?? "0").toFixed(2)}
                  </td>
                  <td>{item.subject}</td>
                  <td className="text-center">
                    {TASK_PRIORITY[item.priority]}{" "}
                  </td>
                  <td className="text-center">
                    {TASK_STATUS[item.task_status]}{" "}
                  </td>
                  <td>{item.owner_name}</td>
                </tr>
              )
            })
          ) : (
            <tr>
              <td colSpan={12} className="text-center">
                <Loading
                  loading={tasks.isLoading}
                  errorText={tasks.isLoading ? "" : "No data available"}
                />
              </td>
            </tr>
          )}
        </tbody>
      </BaseTable>

      {/* <ModalDelete
        data={deleteData}
        modalState={modalDelete}
        onSuccess={() => tasks.refetch()}
      /> */}
    </div>
  )
}
