export function RowList(params: {
  className?: string
  label: string
  value: string
}): JSX.Element {
  return (
    <tr className={params.className}>
      <td className="w-[1px] whitespace-nowrap">{params.label}</td>
      <td className="w-[1px]">:</td>
      <td>{params.value}</td>
    </tr>
  )
}