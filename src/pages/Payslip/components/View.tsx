import { Button, Loading, Modal } from "@/components";
import { useToggle } from "@/utils";
import { useViewSalary } from "../hooks/useViewSalary";
import { Card } from "./Card";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print"

export function View(props: {
    payroll_payment_salary_id?: number
}) {

    const { isActive, toggle } = useToggle(false)

    const { data, isLoading } = useViewSalary({
        payroll_payment_salary_id: [props.payroll_payment_salary_id!],
        enabled: isActive
    })
    

    const contentRef = useRef<HTMLDivElement>(null);
    const handlePrint = useReactToPrint({ contentRef });


    return (
        <>
            <Button
                color="primary"
                onClick={toggle}
            >
                VIEW
            </Button>

            {isActive && (
                <Modal
                    isOpen
                    title="PAYSLIP"
                    closeModal={toggle}
                >
                    <Modal.Body>

                        {isLoading
                            ? <Loading loading={isLoading} />
                            : (
                                <div ref={contentRef}>
                                    <Card
                                        data={data[0]}
                                    />
                                </div>
                            )}


                    </Modal.Body>

                    <Modal.Footer>
                        <div className="flex justify-between">
                            <Button
                                color="primary"
                                onClick={handlePrint}
                            >
                                PRINT
                            </Button>
                            <Button
                                color="primary"
                            >
                                EMAIL
                            </Button>
                        </div>
                    </Modal.Footer>
                </Modal>
            )}
        </>
    );
}