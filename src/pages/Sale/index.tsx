import { HeaderMenu } from "@/components/widgets";
import { Filter, Summary, TableList } from "./components";
import { thisMonth, today } from "@/utils";
import { useState } from "react";
import { FilterType } from "./types";
import { useList } from "./utils";
import { PaginationData } from "@/components/navigations/PaginationData";

export default function Sale(params: {
    asModal?: boolean
}) {

    const thisMonthDate = thisMonth();
    const todayDate = today();

    const [pagination, setPagination] = useState<FilterType>({
        fromDate: thisMonthDate.fromDate,
        toDate: todayDate,
        page: 1,
        limit: 10,
        total: 0,
        pages: 1,
        size: 0,
        keyword: "",
        invoice_status: "2"
    });

    const dataList = useList({
        ...pagination,
        onSuccess: (data) => {
            setPagination({
                ...pagination,
                total: data.total,
                pages: data.pages,
                size: data.size
            })
        }});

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
                    onChangeDateFrom={(date: string) => setPagination({ ...pagination, fromDate: date })}
                    onChangeDateTo={(date: string) => setPagination({ ...pagination, toDate: date })}
                    onChangeSearch={(search: string) => setPagination({ ...pagination, keyword: search })}
                    onChangeInvoiceStatus={(status: string) => setPagination({ ...pagination, invoice_status: status })}
                />
            </section>

            <section>
                <TableList
                    asModal={params.asModal}
                    dataList={dataList}
                />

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
                    sumDataPaid={dataList.data.reduce((prev, curr) => prev + curr.paid, 0)}
                    sumDataExchange={dataList.data.reduce((prev, curr) => prev + curr.exchange, 0)}
                />
                </div>
            </section>

        </section>
    )
}