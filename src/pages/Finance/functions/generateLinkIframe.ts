import { useDetailBill } from "../hooks";

type GenerateLinkTransactionParams = {
  data_source: number;
  data_source_id: number;
  envList: string;
  companyName: string;
  token: string
};

export const generateLinkIframe = ({
  envList,
  data_source,
  data_source_id,
  companyName,
  token
}: GenerateLinkTransactionParams) => {

  const { data, isLoading } = useDetailBill(data_source_id.toString())

  const base = `${envList}/${companyName}/iframe`;
  const tokenQuery = `?token=${token}`;


  if (data_source === 9 && !isLoading) {
    const url = data?.source_type === 1
        ? `${base}/payment-bill/${data_source_id}/${tokenQuery}&permission=AT02`
        : `${base}/payment-bill-service/${data_source_id}/${tokenQuery}&permission=AT02`
    return url
  }


  switch (data_source) {
    case 1:
      return `${base}/spend-money-update/${data_source}/${data_source_id}/${tokenQuery}&permission=FT013`;
    case 2:
      return `${base}/receive-money-update/${data_source}/${data_source_id}/${tokenQuery}&permission=FT033`;
    case 3:
      return `${base}/general-entry-update/${data_source}/${data_source_id}/${tokenQuery}&permission=AT023`;
    case 4:
      return `${base}/transfer-money-update/${data_source}/${data_source_id}/${tokenQuery}&permission=FT033`;
    case 5:
      return `${base}/purchase-order/${data_source_id}/${tokenQuery}&permission=FT033`;
    case 7:
      return `${base}/deposit-vendor-update/${data_source_id}/${tokenQuery}&permission=AT02`;
    case 8:
      return `${base}/opening-balance/${tokenQuery}&permission=AT01`;
    case 10:
      return `${base}/customer-order-update/${data_source_id}/${tokenQuery}&permission=ST023`;
    case 11:
      return `${base}/invoice-update/${data_source_id}/${tokenQuery}&permission=ST12`;
    case 12:
      return `${base}/payment-deposit-update/${data_source_id}/${tokenQuery}&permission=ST16`;
    case 13:
      return `${base}/payment-invoice-update/${data_source_id}/${tokenQuery}&permission=ST14`;
    case 14:
      return `${base}/opening-stock-update/${data_source_id}/${tokenQuery}&permission=IT083`;
    case 18:
      return `${base}/reject-item-update/${data_source}/${data_source_id}/${tokenQuery}&permission=PT`;
    case 20:
      return `${base}/return-items-update/${data_source_id}/${tokenQuery}&permission=ST17`;
    case 22:
      return `${base}/transfer-items-update/${data_source_id}/${tokenQuery}&permission=IT103`;
    case 24:
      return `${base}/received-items-update/${data_source_id}/${tokenQuery}&permission=IT133`;
    case 27:
      return `${base}/adjustment-inventory-update/${data_source_id}/${tokenQuery}&permission=IT133`;
    case 32:
      return `${base}/customer-quotation-update/${data_source_id}/${tokenQuery}&permission=IT06`;
    case 34:
      return `${base}/received-reject-update/${data_source_id}/${tokenQuery}&permission=PT12`;
    case 36:
      return `${base}/build-item-update/${data_source_id}/${tokenQuery}&permission=IT133`;
    case 38:
      return `${base}/profile-asset/${data_source_id}/${tokenQuery}&permission=IT06`;
    case 46:
      return `${base}/bill-service/${data_source_id}/${tokenQuery}&permission=PT02`;
    default:
      return "/";
  }
};
