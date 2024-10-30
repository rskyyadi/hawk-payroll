type PriceLevel = "selling_price_retail" | "selling_wholesales_price" | "selling_distributor_price" | "selling_factory_price" | "selling_online_price" | "selling_special_arrangement_price"

export const getPriceByLevel = (
  priceLevel: string
): PriceLevel => {
  // Vars
  const list: {
    label: string
    value: PriceLevel
  }[] = [
    {
      label: "RETAIL PRICE",
      value: "selling_price_retail"
    },
    {
      label: "WHOLESALES PRICE",
      value: "selling_wholesales_price"
    },
    {
      label: "DISTRIBUTOR PRICE",
      value: "selling_distributor_price"
    },
    {
      label: "FACTORY PRICE",
      value: "selling_factory_price"
    },
    {
      label: "ONLINE PRICE",
      value: "selling_online_price"
    },
    {
      label: "SPECIAL ARRANGEMENT",
      value: "selling_special_arrangement_price"
    },
  ]
  const item = list.find(item => item.label === priceLevel)

  if (item) {
    return item.value
  }

  return "selling_price_retail"
}