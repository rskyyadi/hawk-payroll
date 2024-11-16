export interface ListType {
    invoice_id: number,
    trx_code: string,
    approve_status: number,
    transaction_date: string,
    employee: {
        employee_name: string
    },
    location: {
        location_name: string
    },
    customer: {
        customer_id: number
        customer_name: string
    }
    qty_order: number,
    total_sales: number,
    total_paid: number,
    exchange: number,
    approval_status: number
}