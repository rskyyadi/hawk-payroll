import { Button } from "@/components";
import { useToggle } from "@/utils";
import { IoSendSharp } from "react-icons/io5";
import { Fragment } from "react/jsx-runtime";

export function Detail() {
    const { isActive, toggle } = useToggle(false)

    return (
        <Fragment>
            <Button 
                type="button" 
                color="ghost"
                onClick={toggle} 
                >
                <IoSendSharp />
            </Button>
            {isActive && <div/>}
        </Fragment>
    )
}