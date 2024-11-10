import { useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

type TitleType = { 
    title: string, 
    sort: boolean,
    className?: string,
    align?: string,
}

export function TableHeaderSort(props: {
    title: TitleType[],
    onSort: (item: string, sortType: string) => void,
    className?: string
}) {

    const [active, setActive] = useState<number | null>(null)

    const toggleActive = (index: number, item: string) => {
        setActive(index === active ? null : index)
        const newSort = index === active ? 'asc' : 'desc'
        props.onSort(item, newSort);
    }

    return (
        <>
            {props?.title.map((item, index) => (
                <th key={index} onClick={() => item?.sort ? toggleActive(index, item?.title) : null } className={item.className} >
                    <div className={`flex gap-2 items-center ${item.align === 'right' ? 'justify-end' : (item.align === 'left' ? 'justify-start' : 'justify-center')}`}>
                        {item?.title}
                        { 
                            item?.sort && (
                            index === active ? 
                            <IoIosArrowUp className="w-5 h-5" /> 
                            : <IoIosArrowDown className="w-5 h-5" />
                        )
                        }
                    </div>
                </th>
            ))}
        </>
    )
}
