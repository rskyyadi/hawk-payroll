// React
import { useState } from "react"

// Components
import { PaginationData } from "@/components/navigations/PaginationData"
import { HeaderMenu } from "@/components/widgets"
import { Filter, Summary, TableList } from "./components"

// Contexts
import { ListContext } from "./contexts"

// Third-Party Libraries
import { useLocation } from "react-router"

// Types
import type { FilterType, ListType } from "./types"

// Utils
import { thisMonth, today } from "@/utils"
import { useList } from "./utils"

export default function Sale(params: {
  asModal?: boolean
  toggle?: () => void
  handleClickItem?: (data: ListType, index: number, onComplete?: () => void) => void
}) {
  const location = useLocation()
  const thisMonthDate = thisMonth()
  const todayDate = today()
  const isRegisterSale = location.pathname.includes("register/sale")
  const isRecordSale = location.pathname.includes("record-sale")

  const [pagination, setPagination] = useState<FilterType>({
    fromDate: thisMonthDate.fromDate,
    toDate: todayDate,
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
    size: 0,
    keyword: "",
    invoice_status: isRegisterSale ? "2" : undefined,
    approve_status: isRecordSale ? "1" : undefined
  })

  const dataList = useList({
    ...pagination,
    onSuccess: (data) => {
      setPagination({
        ...pagination,
        total: data.total,
        pages: data.pages,
        size: data.size
      })
    }
  })

  return (
    <section className={`container flex flex-col px-5 gap-5 ${!params.asModal && "my-5"}`}>
      {!params.asModal && (
        <section>
          <HeaderMenu title="REGISTER SALE" />
        </section>
      )}

      <section>
        <Filter
          fromDate={pagination.fromDate}
          toDate={pagination.toDate}
          search={pagination.keyword}
          invoice_status={pagination.invoice_status}
          approve_status={pagination.approve_status}
          showFilterInvoiceStatus={isRegisterSale}
          showFilterApproveStatus={isRecordSale}
          onChangeDateFrom={(date: string) => setPagination({ ...pagination, fromDate: date })}
          onChangeDateTo={(date: string) => setPagination({ ...pagination, toDate: date })}
          onChangeSearch={(search: string) => setPagination({ ...pagination, keyword: search })}
          onChangeInvoiceStatus={(status: string) => setPagination({ ...pagination, invoice_status: status })}
          onChangeApproveStatus={(status?: string) => setPagination({ ...pagination, approve_status: status ? status : undefined })}
        />
      </section>

      <section>
        <ListContext.Provider value={dataList}>
          <TableList
            asModal={params.asModal}
            handleClickItem={params.handleClickItem}
            toggle={params.toggle}
          />
        </ListContext.Provider>

        <div className="mt-5">
          <PaginationData
            data={{
              pagination_data: {
                size: dataList?.paging?.size ?? 1
              }
            }}
            pagination={pagination}
            setPagination={setPagination}
          />
        </div>
      </section>

      <section>
        <div className="mt-4">
          <Summary
            sumDataSales={dataList.data.reduce((prev, curr) => prev + curr.total_sales, 0)}
            sumDataPaid={dataList.data.reduce((prev, curr) => prev + curr.total_paid, 0)}
            sumDataExchange={dataList.data.reduce((prev, curr) => prev + curr.exchange, 0)}
          />
        </div>
      </section>

    </section>
  )
}