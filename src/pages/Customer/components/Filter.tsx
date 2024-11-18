import { Input } from "@/components";
import debounce from "lodash/debounce"

interface FillData {
    locationName: string
    search: string,
    onChangeSearch: (search: string) => void
}

export function Filter({
    onChangeSearch,
    locationName,
}: FillData) {

    return (
        <div>
            <div className="lg:flex gap-2 justify-between items-center">
                <div className="w-full">
                    <Input
                        label="LOCATION"
                        value={locationName}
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
                                onChangeSearch(e.target.value))
                        }
                    />
                </div>
            </div>
        </div>
    );
}