import { useContext, useEffect } from "react"
import { menu } from "@/configs"
import { AuthContext } from "@/contexts"
import { Outlet, useNavigate } from "react-router"
import { PermissionLink } from "../navigations"

export function HomeLayout(): JSX.Element {
  const navigate = useNavigate()
  const { token } = useContext(AuthContext)

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true })
    }

    // eslint-disable-next-line
  }, [token])

  return (
    <div className="drawer lg:drawer-open h-full">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content overflow-auto">
        <Outlet />
      </div>

      <div className="drawer-side !h-full">
        <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>

        <ul className="menu bg-black text-white min-h-full w-60 p-4">
          {menu.map((item, key) => (
            <li key={key} className="mb-5">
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