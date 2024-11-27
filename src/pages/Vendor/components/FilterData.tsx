import { Input } from "@/components";
import debounce from "lodash/debounce"
import { PropsWithChildren } from "react";

type FilterDataTYpe = {
    locationName: string
    search: string,
    onChangeSearch : (search: string) => void
}

export const FilterData = (params: PropsWithChildren<FilterDataTYpe>) => {
    return (
        <div className="flex justify-between">
            <div>
                <Input
                    label="LOCATION"
                    value={params?.locationName} 
                    disabled
                    className="lg:w-[300px] w-full"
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