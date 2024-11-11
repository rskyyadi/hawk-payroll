import { DateInput, Input } from "@/components";
import debounce from "lodash/debounce";
import moment from "moment";
import { DropdownApprove } from "./DropdownStatus";

interface FillData {
  fromDate?: string
  toDate?: string
  search: string,
  approve_status?: string
  onChangeDateTo: (date: string) => void
  onChangeDateFrom: (date: string) => void
  onChangeSearch: (search: string) => void
  onChangeStatus: (status?: string) => void
}

export function Filter({
  fromDate,
  toDate,
  approve_status,
  onChangeDateFrom,
  onChangeDateTo,
  onChangeSearch,
  onChangeStatus
}: FillData) {
  return (
    <div>
      <div className="flex gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="label-text font-bold">DATE FROM</span>
          <DateInput
            selected={moment(fromDate).toDate()}
            onChange={(date: string) => onChangeDateFrom(moment(date).format("YYYY-MM-DD"))}
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="label-text font-bold">END DATE</span>
          <DateInput
            selected={moment(toDate).toDate()}
            minDate={moment(fromDate).toDate()}
            onChange={(date: string) => onChangeDateTo(moment(date).format("YYYY-MM-DD"))}
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="label-text font-bold">STATUS</span>
          <DropdownApprove className="w-52" value={approve_status} onChange={onChangeStatus} />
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