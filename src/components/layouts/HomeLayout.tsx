import { useContext, useEffect, useState } from "react"
import { menu } from "@/configs"
import { AuthContext } from "@/contexts"
import { Outlet, useNavigate } from "react-router"
import { useLocation } from "react-router-dom"
import { PermissionLink } from "../navigations"

export function HomeLayout(): JSX.Element {
  const navigate = useNavigate()
  const location = useLocation()
  const { token } = useContext(AuthContext)

  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true })
    }

    // eslint-disable-next-line
  }, [token])

  useEffect(() => {
    setDrawerOpen(false)
  }, [location.pathname])

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("payroll:drawer-state", { detail: { open: drawerOpen } }))
  }, [drawerOpen])

  return (
    <div className="drawer h-full">
      <input
        id="my-drawer-2"
        type="checkbox"
        className="drawer-toggle"
        checked={drawerOpen}
        onChange={(e) => setDrawerOpen(e.target.checked)}
      />

      <div
        className={`drawer-content overflow-auto transition-all duration-300 ${
          drawerOpen ? "lg:pl-60" : "lg:pl-0"
        }`}>
        <Outlet />
      </div>

      <div className="drawer-side top-[48px] !h-[calc(100%-48px)] z-[2]">
        <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay lg:hidden"></label>

        <ul className="menu bg-black text-white min-h-full w-60 p-4 pb-24 overflow-y-auto">
          {menu.map((item, key) => (
            <li key={key} className="mb-3">
              <div className="border-b rounded-none font-bold mb-1">{item.group}</div>

              <ul>
                {item.list.map((i, k) => {
                  return (
                  <li key={k} className="border-b">
                    <PermissionLink permission={i.permission} to={i.link}>{i.label}</PermissionLink> 
                  </li>
                )
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}