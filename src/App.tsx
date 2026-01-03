// React
import { useContext, useEffect } from "react"

// Assets
import { Logo } from "./assets"

// Components
import { HomeLayout, Layout } from "./components"

// Contexts
import { AuthContext, AuthProvider, DomainProvider } from "./contexts"

// Pages
import Login from "./pages/Login"

// Third-Party Libraries
import { jwtDecode } from "jwt-decode"
import toast, { Toaster } from "react-hot-toast"
import {
  Outlet,
  RouterProvider,
  createBrowserRouter,
  useNavigate
} from "react-router-dom"

// Utils
import { getBasenamePath } from "./utils"

import Home from "./pages/Home"
import RoleAdmin from "./pages/RoleAdmin"
import Feature from "./pages/Feature"
import { BaseSalaryListPage } from "./pages/BaseSalary/BaseSalaryListPage"
import { PeriodeSalaryListPage } from "./pages/PeriodeSalary/PeriodeSalaryListPage"
import ComponentSalary from "./pages/ComponentSalary"
import StaffAccess from "./pages/StaffAccess"
import FiturAccess from "./pages/FiturAccess"
import TransactionBaseSalary from "./pages/TransactionBaseSalary"
import { CreateSalary } from "./pages/Salary/Transaction/CreateSalary"
import { ApprovalSalary } from "./pages/ApprovalSalary"
import { SalaryListPage } from "./pages/Salary/SalaryListPage"
import CreatePaymentSalary from "./pages/PaymentSalary/Transaction/CreatePaymentSalary"
import CreatePaymentPerRow from "./pages/PaymentSalary/Transaction/CreatePaymentPerRow"
import CreatePaymentSelectedRow from "./pages/PaymentSalary/Transaction/CreatePaymentSelectedRow"
import { ApprovalPaymentSalaryListPage } from "./pages/ApprovalPaymentSalary/ApprovalPaymentSalaryListPage"
import Payslip from "./pages/Payslip"

export default function App(): JSX.Element {
  // Hooks
  const { basename } = getBasenamePath()

  // Vars
  const router = createBrowserRouter(
    [
      {
        path: "/",
        element: <DomainChecker />,
        children: [
          {
            path: "/",
            element: <Layout />,
            children: [
              {
                path: "/",
                element: <HomeLayout />,
                children: [
                  {
                    path: "/",
                    element: <Home />
                  },
                  {
                    path: "/transaction",
                    children: [
                      {
                        path: "base-salary",
                        element:<TransactionBaseSalary/>
                      },
                      {
                        path: "create-salary",
                        element:<CreateSalary/>
                      },
                      {
                        path: "approval-salary",
                        element:<ApprovalSalary/>
                      },
                      {
                        path: "payment-salary",
                        element:<CreatePaymentSalary/>
                      },
                      {
                        path: "payment-salary/:payroll_create_salary_id/:employee_id",
                        element:<CreatePaymentPerRow/>
                      },
                      {
                        path:"payment-salary-selected/:payroll_create_salary_id",
                        element:<CreatePaymentSelectedRow/>
                      },
                      {
                        path:"approval-payment-salary",
                        element:<ApprovalPaymentSalaryListPage />
                      }
                    ]
                  },
                  {
                    path: "/register",
                    children: [
                      {
                        path: "base-salary",
                        element: <BaseSalaryListPage />
                      },
                      {
                        path: "salary",
                        element: <SalaryListPage />
                      },
                      {
                        path: "payslip",
                        element: <Payslip />
                      },
                    ]
                  },
                  {
                    path: "/administrator",
                    children: [
                      {
                        path: "role-admin",
                        element: <RoleAdmin />
                      },
                      {
                        path: "features",
                        element: <Feature />
                      },
                      {
                        path: "staff-access",
                        element: <StaffAccess />
                      },
                      {
                        path: "fitur-access",
                        element: <FiturAccess />
                      },
                      {
                        path:"periode-salary",
                        element:<PeriodeSalaryListPage/>
                      },
                      {
                        path:"component-salary",
                        element:<ComponentSalary/>
                      },
                    ]
                  }
                ]
              },
              {
                path: "/login",
                element: <Login />
              }
            ]
          },
        ]
      }
    ],
    { basename }
  )

  return (
    <AuthProvider>
      <DomainProvider>
        <RouterProvider router={router} />
        <Toaster />
      </DomainProvider>
    </AuthProvider>
  )
}

function DomainChecker(): JSX.Element {
  // Hooks
  const navigate = useNavigate()
  const { basename } = getBasenamePath()
  const { token, resetData } = useContext(AuthContext)

  // Vars
  const { companyName } = getBasenamePath()

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode<{ subdomain: string }>(token)

        if (companyName && decoded.subdomain !== companyName) {
          toast.error("You have no access for this company")
          resetData()
          navigate("/login")
        }
      } catch {
        console.error("jwt error")
      }
    }

    // eslint-disable-next-line
  }, [token])

  if (basename === "/") {
    return (
      <div className="bg-black min-h-svh flex flex-col justify-center items-center">
        <img src={Logo} alt="Logo" />
      </div>
    )
  }

  return <Outlet />
}
