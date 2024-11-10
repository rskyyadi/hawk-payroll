import { HeaderMenu } from "@/components/widgets";
import { FilterData, TableList } from "./components";
import { useState } from "react";
import { FilterType } from "./types";
import { useList } from "./utils";

export default function Product(params: { asModal?: boolean }) {
    const [pagination, setPagination] = useState<FilterType>({ product_group_id: null, search: "" } as FilterType);
    const { data, isLoading } = useList(pagination);

    return (
        <section className={`container flex flex-col px-5 gap-5 ${!params.asModal && "my-5"}`}>
            {!params.asModal && (
                <section>
                    <HeaderMenu title="REGISTER PRODUCT" />
                </section>
            )}

            <section>
                <FilterData
                    productGroup={pagination.product_group_id}
                    search={pagination.search}
                    onChangeProductGroup={(product_group_id: string) => setPagination({ ...pagination, product_group_id: Number(product_group_id) })}
                    onChangeSearch={(search: string) => setPagination({ ...pagination, search: search })}
                />
            </section>

            <section>
                <TableList
                    asModal={params.asModal}
                    dataList={data}
                    isLoading={isLoading}
                />
            </section>

        </section>
    )
}