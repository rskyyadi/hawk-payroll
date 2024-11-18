import { HeaderMenu } from "@/components/widgets";
import { FilterData, TableList } from "./components";
import { useState } from "react";
import { FilterType } from "./types";
import { useList } from "./utils";
import { PaginationData } from "@/components/navigations/PaginationData";

export default function Vendor() {
    const [pagination, setPagination] = useState<FilterType>({ 
        location_id: null,
        page: 1,
        limit: 10,
        total: 0,
        pages: 1,
        size: 0,
        keyword: ""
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
        <section className="container flex flex-col px-5 gap-5">
            <section>
                <HeaderMenu title="REGISTER VENDOR" />
            </section>

            <section>
                <FilterData
                    locationId={pagination.location_id!}
                    search={pagination.keyword}
                    onChangeProductGroup={(location_id: string) => setPagination({ ...pagination, location_id: Number(location_id) })}
                    onChangeSearch={(search: string) => setPagination({ ...pagination, keyword: search })}
                />
            </section>

            <section>
                <TableList dataList={dataList} isLoading={dataList?.isLoading} />
            </section>

            <div className="my-5">
                <PaginationData
                    data={{ pagination_data: { size: dataList?.paging?.size ?? 1 }}}
                    pagination={pagination}
                    setPagination={setPagination}
                />
            </div>

        </section>
    )
}