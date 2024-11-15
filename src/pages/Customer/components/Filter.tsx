import { Input, Select } from "@/components";
import { useLocation } from "@/utils";
import debounce from "lodash/debounce"

interface FillData {
    location_id?: string
    search: string,
    onChangeSearch: (search: string) => void
    onChangeLocation: (status: string) => void
}

export function Filter({
    onChangeSearch,
    location_id,
    onChangeLocation
}: FillData) {

    const locationList = useLocation()

    return (
        <div>
            <div className="lg:flex gap-2 justify-between items-center">
                <div className="w-full">
                    <Select
                        label="LOCATION"
                        options={[{ value: "", label: "ALL" }, ...locationList.data]}
                        value={locationList.data.find((item) => item.value === location_id) || { label: 'All', value: "" }}
                        onChange={(status) => onChangeLocation(status?.value ?? "")}
                        className="lg:w-[300px]"
                    />
                </div>
                <div>
                    <Input
                        label="SEARCH"
                        className="lg:w-[300px] md:w-full"
                        placeholder="Search data..."
                        onChange={
                            debounce((e: React.ChangeEvent<HTMLInputElement>) =>
                                onChangeSearch(e.target.value))
                        }
                    />
                </div>
            </div>
        </div>
    );
}