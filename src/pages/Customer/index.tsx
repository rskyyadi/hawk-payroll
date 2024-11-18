import { HeaderMenu } from "@/components/widgets";
import { useState } from "react";
import { Filter, TableList } from "./components";
import { FilterType, ListType } from "./types";
import { useList } from "./utils";
import { useHandleAuth, useLocation } from "@/utils";
import { PaginationData } from "@/components/navigations/PaginationData";

export default function Customer(params: {
  asModal?: boolean
  toggle?: () => void
  handleClickItem?: (data: ListType, index: number, onComplete?: () => void) => void
}) {

  const { userTokenData } = useHandleAuth()
  const userToken = userTokenData()
  const locationList = useLocation()
  const locationName = locationList.data.find((item) => item.value.toString() === userToken?.location_id?.toString())?.label

    const [pagination, setPagination] = useState<FilterType>({
        location_id: userToken?.location_id ? userToken?.location_id.toString() : undefined,
        page: 1,
        limit: 10,
        total: 0,
        pages: 1,
        size: 0,
        keyword: "",
    });

  const dataList = useList({
    ...pagination,
    onSuccess: (data) => {
      setPagination({
        ...pagination,
        total: data.total,
        pages: data.pages,
        size: data.size
      })
    }
  });

  return (
    <section className={`container flex flex-col px-5 gap-5 ${!params.asModal && "my-5"}`}>
      {!params.asModal && (
        <section>
          <HeaderMenu title="REGISTER CUSTOMER" />
        </section>
      )}

            <section className="mb-3">
                <Filter
                  onChangeSearch={(search: string) => setPagination({ ...pagination, keyword: search })}
                  search={pagination.keyword}
                  locationName={locationName ?? ""}
                />
            </section>

      <section>
        <TableList
          dataList={dataList}
        />

        <div className="mt-5">
          <PaginationData
            data={{
              pagination_data: {
                size: dataList?.paging?.size ?? 1
              }
            }}
            pagination={pagination}
            setPagination={setPagination}
          />
        </div>
      </section>
    </section>
  )
}