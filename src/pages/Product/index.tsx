import { HeaderMenu } from "@/components/widgets";
import { FilterData, TableList } from "./components";
import { useState } from "react";
import { FilterType } from "./types";
import { useList } from "./utils";
import { PaginationData } from "@/components/navigations/PaginationData";

type headerState = { title: string, sort: boolean, align?: 'left' | 'right' }
export default function Product() {
    const [pagination, setPagination] = useState<FilterType>({ 
        product_group_id: null,
        page: 1,
        limit: 10,
        total: 0,
        pages: 1,
        size: 0,
        keyword: "",
        sort: ""
    });
    const header: headerState[] = [
        { title: "SELLING PRICE", sort: true },
        { title: "PICTURE", sort: false },
        { title: "STOCK IN", sort: false },
        { title: "STOCK OUT", sort: false },
        { title: "SOH", sort: true }
    ]
    const sortMapping: Record<string, string> = {
        'SELLING PRICE': 'selling_price',
        'PICTURE': '',
        'STOCK IN': '',
        'STOCK OUT': '',
        'SOH': 'soh'
    }
    const handleSort = (item: string, sortType: string) => {
        const sortParam = sortMapping[item] ? `${sortMapping[item]}:${sortType}` : '';
        setPagination({ ...pagination, sort: sortParam, page: 1 })
    }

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
                <HeaderMenu title="REGISTER PRODUCT" />
            </section>

            <section>
                <FilterData
                    productGroup={pagination.product_group_id!}
                    search={pagination.keyword}
                    onChangeProductGroup={(product_group_id: string) => setPagination({ ...pagination, product_group_id: Number(product_group_id) })}
                    onChangeSearch={(search: string) => setPagination({ ...pagination, keyword: search })}
                />
            </section>

            <section>
                <TableList
                    header={header}
                    dataList={dataList}
                    isLoading={dataList?.isLoading}
                    handleSort={handleSort}
                />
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