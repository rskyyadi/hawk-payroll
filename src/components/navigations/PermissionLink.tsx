import { PropsWithChildren } from "react"
import { type LinkProps, Link } from "react-router-dom"
import { usePermissionRoute } from "../../utils"

type Type = LinkProps & { permission?: string; className?: string };

export const PermissionLink = (params: PropsWithChildren<Type>): JSX.Element => {
  const { children, permission, ...rest } = params

  const permissionRoute = usePermissionRoute()

  if (!permission || Boolean(permission && permissionRoute.checkPermission(permission, { disableAlert: true }))) {
    return <Link {...rest}>{children}</Link>
  }

  return (
    <div className={params.className} onClick={() => permissionRoute.checkPermission(permission)}>
      {children}
    </div>
  )
}