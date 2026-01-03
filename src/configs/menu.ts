type menuType = {
  group: string
  list: {
    label: string
    link: string
    permission: string
  }[]
}

export const menu: menuType[] = [
  {
    group: "TRANSACTION",
    list: [
      {
        label: "Base Salary",
        link: "/transaction/base-salary",
        permission: "ALL"
      },
      {
        label: "Create Salary",
        link: "/transaction/create-salary",
        permission: "ALL"
      },
      {
        label: "Approval Salary",
        link: "/transaction/approval-salary",
        permission: "ALL"
      },
      {
        label: "Payment Salary",
        link: "/transaction/payment-salary",
        permission: "ALL"
      },
      {
        label: "Approval Payment Salary",
        link: "/transaction/approval-payment-salary",
        permission: "ALL"
      }
    ]
  },
  {
    group: "REGISTER",
    list: [
      {
        label: "Base Salary",
        link: "/register/base-salary",
        permission: "ALL"
      },
      {
        label: "Salary",
        link: "/register/salary",
        permission: "ALL"
      },
      {
        label: "Payslip",
        link: "/register/payslip",
        permission: "ALL"
      }
    ]
  },
  {
    group: "ADMINISTRATOR",
    list: [
      {
        label: "Role Admin",
        link: "/administrator/role-admin",
        permission: "SUBSCRIBE"
      },
      {
        label: "Features",
        link: "/administrator/features",
        permission: "SUBSCRIBE"
      },
      {
        label: "Periode Salary",
        link: "/administrator/periode-salary",
        permission: "ALL"
      },
      {
        label: "Component Salary",
        link: "/administrator/component-salary",
        permission: "ALL"
      },
      {
        label: "Staff Access",
        link: "/administrator/staff-access",
        permission: "SUBSCRIBE"
      },
      {
        label: "Fitur Access",
        link: "/administrator/fitur-access",
        permission: "SUBSCRIBE"
      },
    ]
  }
]