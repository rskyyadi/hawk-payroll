// React
import { useEffect } from "react"

// Components
import { Pagination } from "./Pagination"

// Types
export type PaginationData = {
  size: number
  total: number
  page: number
  pages: number
  limit: number
  keyword: string
}

export type PaginationState = PaginationData & {
  departemen?: string
  job_position?: string
  main_location?: string
}

export function PaginationData(props: {
  data: { pagination_data: Partial<PaginationData> }
  pagination: PaginationState
  setPagination: React.Dispatch<React.SetStateAction<PaginationState>>
}) {
  useEffect(() => {
    props.setPagination((prev) => {
      return {
        ...prev,
        pages: props.data.pagination_data?.pages ?? 1,
        total: props.data.pagination_data?.total ?? 0
      }
    })
    // eslint-disable-next-line
  }, [props.data.pagination_data.pages, props.data.pagination_data.total])

  const handlePageChange = (page: number) => {
    props.setPagination((prev) => {
      return {
        ...prev,
        page: page
      }
    })
  }

  const handleSize = (sizeValue: string | undefined) => {
    if (sizeValue) {
      props.setPagination((prev) => {
        return {
          ...prev,
          limit: parseInt(sizeValue),
          page: 1
        }
      })
    }
  }

  return (
    <Pagination
      currentPage={props.pagination.page ?? 1}
      totalPage={props.pagination.pages ?? 1}
      onPageChange={handlePageChange}
      onAddShow={(value) => handleSize(value)}
      limit={props.pagination.limit ?? 10}
      total={props.pagination.total ?? 0}
      size={props.data.pagination_data.size ?? 0}
    />
  )
}
