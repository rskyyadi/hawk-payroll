import {Input, Select } from "@/components";
import debounce from "lodash/debounce"

interface FillData {
    location_id?: string
    search: string,
    onChangeSearch: (search: string) => void
    onChangeLocation: (status: string) => void
}

export function Filter({
    onChangeSearch,
}: FillData) {

    return (
        <div>
            <div className="lg:flex gap-2 justify-between items-center">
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
                <div className="flex items-center">
                    <div className="w-full">
                        <Select
                            label="LOCATION"
                            // options={[{ value: "", label: "ALL" }, ...STATUS_OPTIONS]}
                            // value={STATUS_OPTIONS.find((item) => item.value === invoice_status) || { label: 'All', value: "" }}
                            // onChange={(status) => onChangeInvoiceStatus(status?.value ?? "")}
                            className="lg:w-[300px]"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}