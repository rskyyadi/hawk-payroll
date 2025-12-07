import { BaseTable, DateInput, Loading, TableNumber } from "@/components";
import { FilterPaginationType } from "@/types";
import { convertNumber, useHandleAuth } from "@/utils";
import moment from "moment";
import { useState } from "react";
import { useList } from "./hooks";
import { PaginationData } from "@/components/navigations/PaginationData";
import { HeaderMenu } from "@/components/widgets";

interface FilterType extends FilterPaginationType {
    location_id?: number,
    start_date?: string,
    end_date?: string
}

export default function RecordReceivedMoney() {
    const handleAuth = useHandleAuth()
    const token = handleAuth.userTokenData()

    const [pagination, setPagination] = useState<FilterType>({
        page: 1,
        limit: 10,
        total: 0,
        pages: 1,
        size: 0,
        keyword: "",
        start_date: moment().startOf("months").format("YYYY-MM-DD"),
        end_date: moment().format("YYYY-MM-DD"),
        location_id: token?.location_id ? token?.location_id : undefined
    });

    const { data, isLoading, paging } = useList({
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
        <section className="container my-5 flex flex-col gap-5 px-5">
            <HeaderMenu title="RECORD RECEIVED MONEY"/>

            <div className="w-full flex-col lg:flex lg:flex-row justify-center lg:justify-start items-center gap-2 pe-3">
                <div className="label-text pb-1 font-bold pe-2 uppercase">
                    START DATE
                </div>
                <DateInput
                    className="!w-[150px]"
                    placeholderText="Start Date"
                    onChange={(res: Date | null) => {
                        setPagination({
                            ...pagination,
                            start_date: moment(res).format("YYYY-MM-DD")
                        })
                    }}
                    selected={moment(pagination.start_date).toDate()}
                />

                <div className="mt-3 lg:mt-0 lg:px-2 pb-1 label-text font-bold uppercase">
                    END DATE
                </div>
                <DateInput
                    className="!w-[150px]"
                    placeholderText="End Date"
                    minDate={moment(pagination.start_date).toDate()}
                    selected={moment(pagination.end_date).toDate()}
                    onChange={(res: Date | null) => {
                        setPagination({
                            ...pagination,
                            end_date: moment(res).format("YYYY-MM-DD")
                        })
                    }}
                />
            </div>

            <div className="mt-5 ">
                <div className="overflow-x-auto">
                    <BaseTable>
                        <thead className="uppercase">
                            <tr>
                                <th>No</th>
                                <th>Finance ID#</th>
                                <th>Date</th>
                                <th>Group</th>
                                <th>Trader</th>
                                <th>Account</th>
                                <th>Memo</th>
                                <th>Amount</th>
                            </tr>
                        </thead>

                        <tbody>
                            {isLoading || data?.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="text-center">
                                        <Loading loading={isLoading} errorText={isLoading ? "" : "No data available"} />
                                    </td>
                                </tr>
                            ) : data?.map((item, key) => (
                                <tr key={key}>
                                    <td>
                                        {TableNumber({
                                            index: key,
                                            dataLength: paging?.limit ?? 5,
                                            pageCurrent: paging?.page ?? 1,
                                            limit: paging?.size ?? 1,
                                            totalData: paging?.total ?? 0
                                        })}
                                    </td>
                                    <td>{item.trx_code}</td>
                                    <td>{moment(item.transaction_date).format("DD-MM-YYYY")}</td>
                                    <td>{
                                        item.group_card === 1 ? "EMPLOYEE" : item.group_card === 2 ? "CUSTOMER" : "VENDOR"
                                    }</td>
                                    <td>{item.trader}</td>
                                    <td>{`${item.coa_code} - ${item.coa_name}`}</td>
                                    <td>{item.memo}</td>
                                    <td>{convertNumber(Number(item.amount ?? 0)).intoCurrency}</td>
                                </tr>
                            ))}
                        </tbody>
                    </BaseTable>
                </div>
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
        </section>
    )
}