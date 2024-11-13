import { DateInput, Input, Select } from "@/components";
import moment from "moment";
import debounce from "lodash/debounce"
import { STATUS_OPTIONS } from "@/utils";

interface FillData {
    fromDate?: string
    toDate?: string
    search: string,
    invoice_status?: string
    onChangeDateTo: (date: string) => void
    onChangeDateFrom: (date: string) => void
    onChangeSearch: (search: string) => void
    onChangeInvoiceStatus: (status: string) => void
}

export function Filter({
    fromDate,
    toDate,
    invoice_status,
    onChangeDateFrom,
    onChangeDateTo,
    onChangeSearch,
    onChangeInvoiceStatus
}: FillData) {

    return (
        <div>
            <div className="lg:flex gap-2 mb-2">
                <div className="flex items-center mb-2 mr-2">
                    <span className="label-text font-bold w-[120px]">DATE FROM</span>
                    <div className="w-full">
                        <DateInput
                            selected={moment(fromDate).toDate()}
                            onChange={(date: string) => onChangeDateFrom(moment(date).format("YYYY-MM-DD"))}
                        />
                    </div>
                </div>

                <div className="flex items-center mb-2 mr-2">
                    <span className="label-text font-bold w-[120px]">END DATE</span>
                    <div className="w-full">
                        <DateInput
                            selected={moment(toDate).toDate()}
                            minDate={moment(fromDate).toDate()}
                            onChange={(date: string) => onChangeDateTo(moment(date).format("YYYY-MM-DD"))}
                        />
                    </div>
                </div>

                <div className="flex items-center mb-2">
                    <span className="label-text font-bold w-[120px] lg:w-[100px]">STATUS</span>
                    <div className="w-full">
                        <Select
                            options={[{ value: "", label: "ALL" }, ...STATUS_OPTIONS]}
                            value={STATUS_OPTIONS.find((item) => item.value === invoice_status) || { label: 'All', value: "" }}
                            onChange={(status) => onChangeInvoiceStatus(status?.value ?? "")}
                            className="lg:w-[200px]"
                        />
                    </div>
                </div>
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
    );
}