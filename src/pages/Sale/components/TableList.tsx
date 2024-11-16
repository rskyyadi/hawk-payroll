// React
import { useContext } from "react"

// Components
import { BaseTable, Button, Loading, TableNumber } from "@/components"
import { Delete } from "./Delete"
import { Detail } from "./Detail"

// Contexts
import { ListContext } from "../contexts"

// Icons
import { IoSendSharp } from "react-icons/io5"

// Third-Party Libraries
import moment from "moment"

// Types
import type { ListType } from "../types"

// Utils
import { convertNumber } from "@/utils"
import { APPROVE_STATUS } from "../vars"

export function TableList({
  asModal,
  handleClickItem,
  toggle
}: {
  asModal?: boolean,
  handleClickItem?: (data: ListType, index: number, onComplete?: () => void) => void
  toggle?: () => void
}) {
  // Hooks
  const dataList = useContext(ListContext)

  return (
    <div>
      <div className="overflow-x-auto">
        <BaseTable >
          <thead>
            <tr>
              <th>NO</th>
              <th colSpan={asModal ? 1 : 2}>INVOICE ID#</th>
              <th>DATE</th>
              <th>STATUS</th>
              <th>EMPLOYEE</th>
              <th>LOCATION</th>
              <th>CUSTOMER</th>
              <th className="whitespace-pre-line">QTY ORDER</th>
              <th className="whitespace-pre-line">TOTAL SALES</th>
              <th className="whitespace-pre-line">TOTAL PAID</th>
              <th className="whitespace-pre-line">TOTAL EXCHANGE</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {dataList?.isLoading || dataList?.data.length === 0 ? (
              <tr>
                <td colSpan={asModal ? 11 : 12} className="text-center">
                  <Loading loading={dataList?.isLoading} errorText={dataList.isLoading ? "" : "No data available"} />
                </td>
              </tr>
            ) : dataList.data.map((item, key) => (
              <tr>
                <td>
                  {TableNumber({
                    index: key,
                    dataLength: dataList?.paging?.limit ?? 5,
                    pageCurrent: dataList?.paging?.page ?? 1,
                    limit: dataList?.paging?.size ?? 1,
                    totalData: dataList?.paging?.total ?? 0
                  })}
                </td>
                {!asModal &&
                  <td>
                    <Detail invoiceId={item.invoice_id} />
                  </td>}
                <td >
                  <section className="flex justify-start items-center">
                    {asModal && (
                      <div>
                        <Button className="btn-ghost btn-sm p-2"
                          onClick={() => {
                            if (handleClickItem) {
                              handleClickItem(item, key, toggle)
                            }
                          }}>
                          <IoSendSharp />
                        </Button>
                      </div>
                    )}

                    <div className="ps-2">
                      {item.trx_code}
                    </div>
                  </section>
                </td>
                <td>{moment(item.transaction_date).format("DD/MM/YYYY")}</td>
                <td>{APPROVE_STATUS[item.approval_status]}</td>
                <td>{item.employee.employee_name}</td>
                <td>{item.location.location_name}</td>
                <td>{item.customer.customer_name}</td>
                <td className="text-center">{item.qty_order ? convertNumber(item.qty_order).intoNormalAmount : 0}</td>
                <td className="text-right">{item.total_sales ? convertNumber(item.total_sales).intoCurrency : 0}</td>
                <td className="text-right">{item.total_paid ? convertNumber(item.total_paid).intoCurrency : 0}</td>
                <td className="text-right">{item.exchange ? convertNumber(item.exchange).intoCurrency : 0}</td>
                <td>
                  <section className="flex justify-center">
                    {item.approval_status === 1 && <Delete data={item} refetch={dataList.refetch} />}
                  </section>
                </td>
              </tr>
            ))}
          </tbody>
        </BaseTable>
      </div>
    </div>
  )
}
