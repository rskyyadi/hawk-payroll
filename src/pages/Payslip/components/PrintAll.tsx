import { Button } from "@/components"
import { useMemo, useRef, useState } from "react"
import { useReactToPrint } from "react-to-print"
import { useViewSalary } from "../hooks/useViewSalary"
import { Card } from "./Card"

export function PrintAll(props: {
    checkedRows: Record<number, boolean>
}) {

    const checkedIds = useMemo(() => {
        return Object.entries(props.checkedRows)
            .filter(([_, checked]) => checked)
            .map(([id]) => Number(id))
    }, [props.checkedRows])

    const [enabled, setEnabled] = useState(false)

    const { data, isLoading } = useViewSalary({
        payroll_payment_salary_id: checkedIds,
        enabled
    })

    const contentRef = useRef<HTMLDivElement>(null)

    const handlePrint = useReactToPrint({
        contentRef,
        documentTitle: "Payslip"
    })

    const onPrint = () => {
        if (checkedIds.length === 0) return
        setEnabled(true)
    }

    if (enabled && !isLoading && data.length > 0) {
        setTimeout(() => {
            handlePrint()
            setEnabled(false)
        }, 300)
    }

    return (
        <>
            <Button
                color="primary"
                disabled={checkedIds.length === 0 || isLoading}
                onClick={onPrint}
                loading={isLoading ? "true" : undefined}
            >
                {isLoading ? "LOADING..." : "PRINT"}
            </Button>

            <div style={{ display: "none" }}>
                <div ref={contentRef}>
                    {data.map((item, index) => (
                        <div
                            key={index}
                            style={{ pageBreakAfter: "always" }}
                        >
                            <Card 
                                data={item} 
                            />
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
