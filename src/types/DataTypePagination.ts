export interface DataTypePagination<T> {
    payload: T[],
    pagination_data: {
        page: number,
        pages: number,
        size: number,
        total: number,
    }
}