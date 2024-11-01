import { HeaderMenu } from "@/components/widgets";
import { Filter, Summary, TableList } from "./components";
import { thisMonth, today } from "@/utils";
import { useState } from "react";

export default function Sale() {

    const thisMonthDate = thisMonth();
    const todayDate = today();

    const [fillData, setFillData] = useState({
        fromDate: thisMonthDate.fromDate,
        toDate: todayDate,
        search: ""
    });


    return (
        <section className="container my-5 flex flex-col px-5 gap-5">
            <section>
                <HeaderMenu title="REGISTER SALE" />
            </section>

            <section>
                <Filter
                    fromDate={fillData.fromDate}
                    toDate={fillData.toDate}
                    search={fillData.search}
                    onChangeDateFrom={(date: string) => setFillData({ ...fillData, fromDate: date })}
                    onChangeDateTo={(date: string) => setFillData({ ...fillData, toDate: date })}
                    onChangeSearch={(search: string) => setFillData({ ...fillData, search })}
                />
            </section>

            <section>
                <TableList />
            </section>

            <section>
                <Summary />
            </section>

        </section>
    )
}