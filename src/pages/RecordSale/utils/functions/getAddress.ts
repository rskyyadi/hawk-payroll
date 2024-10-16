// Third-Party Libraries
import { capitalize } from "lodash"

export const getAddress = (data: {
  address?: string
  province_name?: string
  regency_name?: string
  subdistrict_name?: string
  village_name?: string
}): string => {
  let shippedAddress = ""

  if (data.address) {
    shippedAddress += data.address
  }

  if (data.village_name) {
    shippedAddress += ", " + data.village_name
  }

  if (data.subdistrict_name) {
    shippedAddress += ", " + data.subdistrict_name
  }

  if (data.regency_name) {
    shippedAddress += ", " + data.regency_name
  }

  if (data.province_name) {
    shippedAddress += ", " + data.province_name
  }

  return shippedAddress
    .split(" ")
    .map((word) => capitalize(word))
    .join(" ")
}
