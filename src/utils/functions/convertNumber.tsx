export function convertNumber(value: number): {
  intoCurrency: string
  intoNormalAmount: string
} {
  const options = {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  };

  return {
    intoCurrency: value.toLocaleString('en-US', options),
    intoNormalAmount: value.toLocaleString('en-US', options)
  }
}