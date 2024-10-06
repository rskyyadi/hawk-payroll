// Third-Party Libraries
import { Outlet } from "react-router"
import { Link } from "react-router-dom"

export function HomeLayout(): JSX.Element {
  return (
    <div className="drawer lg:drawer-open h-full">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content overflow-auto">
        <Outlet />
      </div>

      <div className="drawer-side !h-full">
        <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>

        <ul className="menu bg-black text-white min-h-full w-60 p-4">
          <li className="mb-5">
            <div className="border-b rounded-none font-bold">TRANSACTION</div>
            <ul>
              <li className="border-b"><a>Record Task</a></li>

              <li className="border-b">
                <Link to="/record-sale">Record Sale</Link>
              </li>

              <li className="border-b"><a>Record Expense</a></li>
              <li className="border-b"><a>Checkin - Checkout</a></li>
            </ul>
          </li>

          <li className="mb-5">
            <div className="border-b rounded-none font-bold">REGISTER</div>
            <ul>
              <li className="border-b"><a>Sale</a></li>
              <li className="border-b"><a>Finance</a></li>
              <li className="border-b"><a>Product</a></li>
              <li className="border-b"><a>Staff</a></li>
              <li className="border-b"><a>Customer</a></li>
              <li className="border-b"><a>Vendor</a></li>
            </ul>
          </li>

          <li className="mb-5">
            <div className="border-b rounded-none font-bold">ADMINISTRATOR</div>
            <ul>
              <li className="border-b"><a>Find Information</a></li>
              <li className="border-b"><a>Report</a></li>
              <li className="border-b"><a>Setup</a></li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  )
}