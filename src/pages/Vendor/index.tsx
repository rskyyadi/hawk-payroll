import { HeaderMenu } from "@/components/widgets";
import { FilterData, TableList } from "./components";
import { useState } from "react";
import { FilterType } from "./types";
import { useList } from "./utils";
import { PaginationData } from "@/components/navigations/PaginationData";
import { useHandleAuth, useLocation } from "@/utils";

export default function Vendor() {
    const { userTokenData } = useHandleAuth()
    const userToken = userTokenData()
    const locationList = useLocation()
    const locationName = locationList.data.find((item) => item.value.toString() === userToken?.location_id?.toString())?.label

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
                    locationName={locationName ?? ""}
                    search={pagination.keyword}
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