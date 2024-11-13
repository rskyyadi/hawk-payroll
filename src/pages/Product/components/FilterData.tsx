import { Input, Select } from "@/components";
import debounce from "lodash/debounce"
import { PropsWithChildren } from "react";
import { useProductGroup } from "../utils";

type FilterDataTYpe = {
    productGroup: number | null
    search: string,
    onChangeProductGroup : (product_group_id: string) => void
    onChangeSearch : (search: string) => void
}

export const FilterData = (params: PropsWithChildren<FilterDataTYpe>) => {
    const { dataProduct, isLoadingProduct } = useProductGroup()

    return (
        <div className="flex justify-between">
            <div>
                <Select
                    label="PRODUCT GROUP"
                    className="lg:w-[300px] md:w-full"
                    value={params?.productGroup ? dataProduct.find(item => item.value === params?.productGroup?.toString()) : undefined} 
                    onChange={(e) => params?.onChangeProductGroup(e?.value ?? "")}
                    isLoading={isLoadingProduct}
                    options={dataProduct}
                />

            </div>

            <div>
                <Input
                    label="SEARCH"
                    className="lg:w-[300px] md:w-full"
                    placeholder="Search data..."
                    onChange={
                        debounce((e: React.ChangeEvent<HTMLInputElement>) =>
                            params?.onChangeSearch(e.target.value ))
                    }
                />
            </div>

        </div>
    );
}