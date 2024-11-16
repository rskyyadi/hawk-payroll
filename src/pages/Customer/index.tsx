import { HeaderMenu } from "@/components/widgets";
import { useState } from "react";
import { Filter, TableList } from "./components";
import { FilterType, ListType } from "./types";
import { useList } from "./utils";
import { useHandleAuth } from "@/utils";

export default function Customer(params: {
  asModal?: boolean
  toggle?: () => void
  handleClickItem?: (data: ListType, index: number, onComplete?: () => void) => void
}) {

  const { userTokenData } = useHandleAuth()
  const userToken = userTokenData()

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

  // console.log(dataList);
  

  return (
    <section className={`container flex flex-col px-5 gap-5 ${!params.asModal && "my-5"}`}>
      {!params.asModal && (
        <section>
          <HeaderMenu title="REGISTER CUSTOMER" />
        </section>
      )}

            <section className="mb-3">
                <Filter
                    search={pagination.keyword}
                    location_id={pagination.location_id}
                    onChangeLocation={(locationId: string) => setPagination({ ...pagination, location_id: locationId })}
                    onChangeSearch={(keyword: string) => setPagination({ ...pagination, keyword: keyword })}
                />
            </section>

      <section>
        <TableList
          asModal={params.asModal}
          dataList={dataList}
        />

        <div className="mt-5">
          {/* <PaginationData
            data={{
              pagination_data: {
                size: dataList?.paging?.size ?? 1
              }
            }}
            pagination={pagination}
            setPagination={setPagination}
          /> */}
        </div>
      </section>
    </section>
  )
}