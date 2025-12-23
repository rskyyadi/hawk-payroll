import { Loading } from "@/components";

type TableFetching = {
  colSpan?: number
  loading?: boolean
}

export const TableFetching = ({ colSpan, loading }: TableFetching) => (
  <tr>
    <td colSpan={colSpan ? colSpan : 1} className="text-center">
      <Loading loading={loading} errorText="No data available" />
    </td>
  </tr>
)