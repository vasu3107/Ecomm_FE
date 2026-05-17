import { OrderDetailsContent } from './order-details-content';
import Heading from '@components/ui/heading';
import { IoClose } from 'react-icons/io5';
import OrderStatus from './order-status';
import { useTranslation } from 'next-i18next';
import {
  DiscountPrice,
  DeliveryFee,
  TotalPrice,
  SubTotalPrice,
} from '@components/order/price';
import { useUI } from '@contexts/ui.context';
import { viewOrderApi } from '../../api/checkoutApi';
import { useEffect, useState } from 'react';

const OrderDrawer: React.FC = () => {
  const { t } = useTranslation('common');
  const { data, closeDrawer } = useUI();
  const [orderData, setOrderData] = useState([]);

  const ViewOrder = () => {
    viewOrderApi(data?.id).then((response) => {
      setOrderData(response?.data);
    });
  };

  useEffect(() => {
    ViewOrder();
  }, [data?.id]);

  return (
    <>
      {data !== '' && (
        <div className="block">
            <div className="relative flex items-center justify-between w-full border-b ltr:pl-5 rtl:pr-5 md:ltr:pl-7 md:rtl:pr-7 border-border-base">
              <Heading variant="titleMedium">
                {t('text-order-details')}:
              </Heading>
              <button
                className="flex items-center justify-center px-4 py-6 text-2xl transition-opacity md:px-6 lg:py-7 focus:outline-none text-brand-dark hover:opacity-60"
                onClick={closeDrawer}
                aria-label="close"
              >
                <IoClose />
              </button>
            </div>
            <div className="p-5 md:p-8">
              <div className="text-[14px] opacity-70 mb-3 text-brand-dark">
                {t('text-delivery-address')}
              </div>
              <div className="rounded border border-solid min-h-[90px] bg-fill-base p-4 border-border-two text-[12px] md:text-[14px]">
                <p className="text-brand-dark opacity-70">
                {orderData?.customerAddress?.shipping_address_line_1 || 'No Address found'} ,
                {orderData?.customerAddress?.shipping_address_line_2}
                
                </p>
              </div>
              <OrderStatus status={data?.status?.serial} />
              <div className="grid grid-cols-12 bg-fill-base py-3 rounded-[3px] text-brand-dark/70 text-[12px] md:text-[14px]">
                <div className="col-span-2"></div>
                <div className="col-span-5">Items Name</div>
                <div className="col-span-3 text-center md:ltr:text-left md:rtl:text-right">
                  Quantity
                </div>
                <div className="col-span-2">Price</div>
              </div>
              {orderData?.order_items?.map((item: any, index: any) => (
                <OrderDetailsContent key={index} item={item} />
              ))}
              <div className="mt-3 ltr:text-right rtl:text-left">
                <div className="text-black inline-flex flex-col text-[12px] md:text-[14px]">
                  <div className="pb-1 mb-2  ltr:pl-20 rtl:pr-20">
                    {typeof data?.discount === 'number' && (
                      <p className="flex justify-between mb-2">
                        <span className="ltr:mr-8 rtl:ml-8">Discount: </span>
                        <span className="font-medium">
                          <DiscountPrice discount={orderData?.total} />
                        </span>
                      </p>
                    )}
                    {typeof data?.delivery_fee === 'number' && (
                      <p className="flex justify-between mb-2">
                        <span className="ltr:mr-8 rtl:ml-8">Delivery Fee:</span>
                        <span className="font-medium">
                          <DeliveryFee delivery={10} />
                        </span>
                      </p>
                    )}
                  </div>
                  <p className="flex justify-between mb-2 ltr:pl-20 rtl:pr-20">
                    <span className="ltr:mr-8 rtl:ml-8">Total Cost:</span>
                    <span className="font-medium">
                      <TotalPrice items={data?.total_amount} />
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
      )}
    </>
  );
};

export default OrderDrawer;
