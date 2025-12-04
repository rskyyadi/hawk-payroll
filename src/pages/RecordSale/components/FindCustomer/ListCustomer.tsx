import { Button, Loading, Modal, Select } from "@/components";
import { useHandleAuth, useLocation, useToggle } from "@/utils";
import { useState } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { useListCustomerByLocation } from "./utils";
import { CustomerType } from "../../types";
import { FindCustomer } from ".";

export function ListCustomer(props: {
    onSuccess: (customer: CustomerType) => void
}) {

    const { isActive, toggle } = useToggle(false)

    return (
        <>
            <Button
                color="primary"
                className="rounded-md"
                onClick={toggle}
            >
                <IoSearchSharp size={20} />
            </Button>

            {isActive &&
                <ModalSection
                    toggle={toggle}
                    onSuccess={props.onSuccess}
                />
            }
        </>
    )
}


function ModalSection(props: {
    toggle: () => void
    onSuccess: (customer: CustomerType) => void
}) {

    const { userTokenData } = useHandleAuth()
    const userToken = userTokenData()

    const [locationCustomer, setLocationCustomer] = useState<string>(userToken?.location_id?.toString() ?? "")
    const { data, isLoading } = useListCustomerByLocation({ location_id: Number(locationCustomer) })
    const { data: listLocation, isLoading: isLoadingLocation } = useLocation()

    const handleSelectFromList = (item: CustomerType) => {
        props.onSuccess(item)
        props.toggle()
    }


    return (
        <Modal
            isOpen
            title="LIST CUSTOMER BY LOCATION"
            closeModal={props.toggle}
        >
            <Modal.Body>
                <div className="mb-4 w-[400px]">
                    <Select
                        options={listLocation}
                        value={listLocation.find(item => item.value === locationCustomer.toString())}
                        onChange={(e) => setLocationCustomer(e?.value ?? "")}
                        isLoading={isLoadingLocation}
                        label="LOCATION"
                    />
                </div>

                <div>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>NO</th>
                                <th>CUSTOMER</th>
                                <th>MOBILE</th>
                                <th>COUNTRY</th>
                                <th>LOCATION</th>
                                <th>ACTION</th>
                            </tr>
                        </thead>

                        <tbody>
                            {isLoading || data?.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center">
                                        <Loading loading={isLoading} errorText={isLoading ? "" : "No data available"} />
                                    </td>
                                </tr>
                            ) : (
                                data?.map((item, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{item.customer_name}</td>
                                        <td>{item.handphone}</td>
                                        <td>{item.country_name}</td>
                                        <td>{item.location_name}</td>
                                        <td>
                                            <FindCustomer
                                                onSuccess={handleSelectFromList}
                                                isFindByListCustomer
                                                handphone={item.handphone}
                                            />
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Modal.Body>
        </Modal>
    )
}