import { IoCheckmarkCircle } from 'react-icons/io5';
import OrderDetails from '@components/order/order-details';
import { useOrderQuery } from '@framework/order/get-order';
import { useRouter } from 'next/router';
import usePrice from '@framework/product/use-price';
import { useTranslation } from 'next-i18next';
import { useEffect, useState } from 'react';
import { viewOrderApi } from 'src/api/checkoutApi';
import dayjs from 'dayjs';
import SidebarCartLoader from '@components/ui/loaders/sidebar-cart-loader';

export default function OrderInformation() {
  const {
    query: { id },
  } = useRouter();

  const { t } = useTranslation('common');
  const { data } = useOrderQuery(id?.toString()!);
  const [viewOrderDetails, setViewOrderDetails] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);

  const { price: total } = usePrice(
    data && {
      amount: data.shipping_fee ? data.total + data.shipping_fee : data.total,
      currencyCode: 'USD',
    }
  );

  const fetchViewOrderDetails = () => {
    if (id !== undefined) {
      setIsLoading(true);
      viewOrderApi(id).then((response) => {
        setViewOrderDetails(response?.data);
      }).catch((err) => {
      }).finally(() => {
        setIsLoading(false);
      })
    }
  }

  useEffect(() => {
    fetchViewOrderDetails();
  }, [id])

  return (
    <div className="py-16 xl:px-32 2xl:px-44 3xl:px-56 lg:py-20">
      {isLoading ? <SidebarCartLoader /> :
        <>
          <div className="flex items-center justify-start px-4 py-4 mb-6 text-sm border rounded-md border-border-base bg-fill-secondary lg:px-5 text-brand-dark md:text-base lg:mb-8">
            <span className="flex items-center justify-center w-10 h-10 rounded-full ltr:mr-3 rtl:ml-3 lg:ltr:mr-4 lg:rtl:ml-4 bg-brand bg-opacity-20 shrink-0">
              <IoCheckmarkCircle className="w-5 h-5 text-brand" />
            </span>
            {t('text-order-received')}
          </div>

          <ul className="flex flex-col border rounded-md border-border-base bg-fill-secondary md:flex-row mb-7 lg:mb-8 xl:mb-10">
            <li className="px-4 py-4 text-base font-semibold border-b border-dashed text-brand-dark lg:text-lg md:border-b-0 md:border-r border-border-two lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="block text-xs font-normal leading-5 uppercase text-brand-muted">
                {t('text-order-number')}:
              </span>
              {viewOrderDetails?.order_number}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark lg:text-lg md:border-b-0 md:border-r lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {t('text-date')}:
              </span>
              {dayjs(viewOrderDetails?.order_date).format('DD/MM/YYYY')}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark lg:text-lg md:border-b-0 md:border-r lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {t('text-email')}:
              </span>
              {viewOrderDetails?.customerAddress.customer_email}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark lg:text-lg md:border-b-0 md:border-r lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {t('text-total')}:
              </span>
              {t('AUD')} {viewOrderDetails?.total}
            </li>
            <li className="px-4 py-4 text-base font-semibold border-b border-gray-300 border-dashed text-brand-dark lg:text-lg md:border-b-0 md:border-r lg:px-6 xl:px-8 md:py-5 lg:py-6 last:border-0">
              <span className="uppercase text-[11px] block text-brand-muted font-normal leading-5">
                {t('text-payment-method')}:
              </span>
              {viewOrderDetails?.payment_option}
            </li>
          </ul>
          <OrderDetails data={viewOrderDetails} />
        </>}
    </div>
  );
}
