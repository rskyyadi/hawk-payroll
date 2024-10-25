export type ErrorFetch<T> = {
  response: {
    message: string
    status: number
    data: { [K in keyof T]: T[K] }
  }
}