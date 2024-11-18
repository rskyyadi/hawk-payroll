import { Input, Select } from "@/components";
import debounce from "lodash/debounce"
import { PropsWithChildren } from "react";
import { useLocation } from "../utils";

type FilterDataTYpe = {
    locationId: number | null
    search: string,
    onChangeProductGroup : (product_group_id: string) => void
    onChangeSearch : (search: string) => void
}

export const FilterData = (params: PropsWithChildren<FilterDataTYpe>) => {
    const { dataLocation, isLoadingLocation } = useLocation()

    return (
        <div className="flex justify-between">
            <div>
                <Select
                    label="LOCATION"
                    className="lg:w-[300px] md:w-full"
                    value={params?.locationId ? dataLocation.find(item => item.value === params?.locationId?.toString()) : undefined} 
                    onChange={(e) => params?.onChangeProductGroup(e?.value ?? "")}
                    isLoading={isLoadingLocation}
                    options={dataLocation}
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