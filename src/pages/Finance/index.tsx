import { FilterPaginationType } from "@/types"
import { useState } from "react"
import { exportPdf, prevYear, thisMonth, thisWeek, thisYear, today } from "@/utils"
import { BaseTable, Card, Loading } from "@/components"
import { DropdownAccount, FilterByDate, FooterSummary, TableList } from "./components"
import moment from "moment"
import { useList } from "./hooks"
import { HeaderMenu } from "@/components/widgets"
import { PaginationData } from "@/components/navigations/PaginationData"
import { FooterMenu } from "@/components/widgets/FooterMenu"
import { ExportExcel, ExportPdf } from "./functions"

interface FilterType extends FilterPaginationType {
    CoaID?: string
    dateFrom?: string
    dateTo?: string
}

export default function Finance() {

    const todayDate = today()
    const prevYearDate = prevYear()
    const thisYearDate = thisYear()
    const thisMonthDate = thisMonth()
    const thisWeekDate = thisWeek()
    const [balance, setBalance] = useState({ beginning: 0, current: 0 })

    const [pagination, setPagination] = useState<FilterType>({
        page: 1,
        limit: 10,
        total: 0,
        pages: 1,
        size: 0,
        keyword: "",
        CoaID: "0",
        dateFrom: thisMonthDate.fromDate,
        dateTo: todayDate
    });


    const { data, isLoading, paging, setData, refetch } = useList({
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

    // console.log(data);


    const handleCheckData = (index: number) =>
        setData(prev => ({
            ...prev,
            data_register: prev.data_register.map((item, i) =>
                i === index ? { ...item, checked: !item.checked } : item
            )
        }));


    return (
        <section className="flex flex-col gap-2 mt-2 mx-3">
            <HeaderMenu title="REGISTER FINANCE" />
            <Card className="bg-white">
                <Card.Body>
                    <section className="container flex-col lg:flex lg:flex-row justify-center lg:justify-between">
                        <div className="w-full lg:w-1/2 flex-col lg:flex lg:flex-row justify-center lg:justify-start items-center">
                            <div className="label-text pb-1 font-bold pe-6">ACCOUNT</div>
                            <DropdownAccount
                                value={null}
                                currentBalance={data.currentbalance ?? 0}
                                onChange={(item) => {
                                    setPagination({
                                        ...pagination,
                                        CoaID: item?.value ?? "0"
                                    })
                                }}
                            />
                        </div>
                    </section>
                    <FilterByDate
                        permission="06"
                        dateFrom={pagination.dateFrom!}
                        dateTo={pagination.dateTo!}
                        onChangeDateFrom={(dateFrom) => {
                            const isValid = moment(dateFrom).isBefore(pagination.dateTo)
                            setPagination({
                                ...pagination,
                                dateFrom: isValid ? dateFrom : pagination.dateTo
                            })
                        }}
                        onChangeDateTo={(dateTo) => setPagination({ ...pagination, dateTo })}
                        onClickPrevYear={() =>
                            setPagination({
                                ...pagination,
                                dateFrom: prevYearDate.fromDate,
                                dateTo: prevYearDate.toDate
                            })
                        }
                        onClickThisYear={() =>
                            setPagination({
                                ...pagination,
                                dateFrom: thisYearDate.fromDate,
                                dateTo: thisYearDate.toDate
                            })
                        }
                        onClickThisWeek={() =>
                            setPagination({
                                ...pagination,
                                dateFrom: thisWeekDate.fromDate,
                                dateTo: thisWeekDate.toDate
                            })
                        }
                        onClickThisMonth={() =>
                            setPagination({
                                ...pagination,
                                dateFrom: thisMonthDate.fromDate,
                                dateTo: thisMonthDate.toDate
                            })
                        }
                        onClickToday={() =>
                            setPagination({
                                ...pagination,
                                dateFrom: todayDate,
                                dateTo: todayDate
                            })
                        }
                    />
                </Card.Body>
            </Card>

            <div className="overflow-x-scroll max-h-[calc(100vh-500px)]">
                <Card className="bg-white">
                    <Card.Body>
                        <div className="overflow-x-auto">
                            <BaseTable>
                                <thead className="uppercase">
                                    <tr>
                                        <th>No</th>
                                        <th>Trade Id</th>
                                        <th>Date</th>
                                        <th>Trader</th>
                                        <th>Ref No</th>
                                        <th>MRK</th>
                                        <th>Memo</th>
                                        <th>Location</th>
                                        <th>Debit</th>
                                        <th>Credit</th>
                                        <th>Check</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {isLoading || data?.data_register.length === 0 ? (
                                        <tr>
                                            <td colSpan={12} className="text-center">
                                                <Loading loading={isLoading} errorText={isLoading ? "" : "No data available"} />
                                            </td>
                                        </tr>
                                    ) : data?.data_register?.map((item, key) => (
                                        <TableList
                                            index={key}
                                            data={item}
                                            paging={paging}
                                            onChangeCheckbox={() => handleCheckData(key)}
                                            dateFrom={pagination.dateFrom ?? ""}
                                            dateTo={pagination.dateTo ?? ""}
                                            refetch={refetch}
                                        />
                                    ))}
                                </tbody>
                            </BaseTable>
                        </div>

                        <div className="mt-5">
                            <PaginationData
                                data={{
                                    pagination_data: {
                                        size: paging?.size ?? 1
                                    }
                                }}
                                pagination={pagination}
                                setPagination={setPagination}
                            />
                        </div>
                    </Card.Body>
                </Card>
            </div>
            <div className="mt-2 mb-2">
                <FooterMenu
                    customRightElement={
                        <FooterSummary data={data.data_register} dateFrom={pagination.dateFrom ?? ""} />
                    }
                    export={{
                        actiontype: "export",
                        onClick: () => {
                            ExportExcel({
                                data: data.data_register,
                                filter: {
                                    dateFrom: pagination.dateFrom ?? "",
                                    dateTo: pagination.dateTo ?? ""
                                },
                                fileName: "finance_register_by_date_range",
                                title: "FINANCE REGISTER BY DATE RANGE"
                            })
                        }
                    }}
                    pdf={{
                        actiontype: "pdf",
                        onClick: () => {
                            exportPdf({
                                documentComponent: (
                                    <ExportPdf
                                        data={data.data_register}
                                        filter={{
                                            dateFrom: pagination.dateFrom ?? "",
                                            dateTo: pagination.dateTo ?? ""
                                        }}
                                        title="FINANCE REGISTER BY DATE RANGE"
                                    />
                                ),
                                fileName: "finance_register_by_date_range"
                            })
                        }
                    }}
                />
            </div>
        </section>
    )
}