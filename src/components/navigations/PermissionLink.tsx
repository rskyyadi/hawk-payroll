import { PropsWithChildren } from "react"
import { type LinkProps, Link, useLocation } from "react-router-dom"
import { usePermissionRoute } from "../../utils"

type Type = LinkProps & { permission?: string; className?: string };

export const PermissionLink = (params: PropsWithChildren<Type>): JSX.Element => {
  const { children, permission, to, className, ...rest } = params

  const location = useLocation()
  const permissionRoute = usePermissionRoute()

  // cek apakah link ini aktif
  const isActive = location.pathname === to

  // DaisyUI override → tambahkan "active"
  const activeClass = isActive ? "active !bg-primary !text-black font-bold mr-[-16px] ml-[-8px] rounded-tr-none rounded-br-none pl-[24px] my-[-1px]" : ""

  if (!permission || Boolean(permission && permissionRoute.checkPermission(permission, { disableAlert: true }))) {
    return (
      <Link
        {...rest}
        to={to}
        className={`hover:bg-[#facd5f] hover:rounded-tr-none hover:rounded-br-none hover:pl-[24px] hover:my-[1px] hover:text-white hover:mr-[-16px] hover:ml-[-8px] ${className ?? ""} ${activeClass}`}
      >
        {children}
      </Link>
    )
  }

  return (
    <div
      className={`${className ?? ""} ${activeClass}`}
      onClick={() => permissionRoute.checkPermission(permission)}
    >
      {children}
    </div>
  )
}
