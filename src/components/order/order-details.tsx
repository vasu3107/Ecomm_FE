import { useOrderQuery } from '@framework/order/get-order';
import usePrice from '@framework/product/use-price';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import Heading from '@components/ui/heading';
const OrderItemCard = ({ product }: { product: any }) => { 
  const { price: itemTotal } = usePrice({
    amount: product.price * product.quantity,
    currencyCode: 'USD',
  });
  const { t } = useTranslation('common');

  return (
    <tr
      className="font-normal border-b border-border-base last:border-b-0"
      key={product.id}
    >
      <td className="p-4">
        {product?.product_id?.product_name} * {product?.quantity}
      </td>
      <td className="p-4">{t('AUD')} {product?.subTotal}</td>
    </tr>
  );
};
const OrderDetails: React.FC<{ data: any, className?: string }> = ({
  data,
  className = 'pt-10 lg:pt-12',
}) => {
  const { t } = useTranslation('common');
  const {
    query: { id },
  } = useRouter();
  const { data: order } = useOrderQuery(id?.toString()!);
  const { price: subtotal } = usePrice(
    order && {
      amount: order.total,
      currencyCode: 'USD',
    }
  );
  const { price: total } = usePrice(
    order && {
      amount: order.shipping_fee
        ? order.total + order.shipping_fee
        : order.total,
      currencyCode: 'USD',
    }
  );
  const { price: shipping } = usePrice(
    order && {
      amount: order.shipping_fee,
      currencyCode: 'USD',
    }
  );

  return (
    <div className={className}>
      <Heading variant="heading" className="mb-6 xl:mb-7">
        {t('text-order-details')}:
      </Heading>
      <table className="w-full text-sm font-semibold text-brand-dark lg:text-base">
        <thead>
          <tr>
            <th className="w-1/2 p-4 bg-fill-secondary ltr:text-left rtl:text-right ltr:first:rounded-tl-md rtl:first:rounded-tr-md">
              {t('text-product')}
            </th>
            <th className="w-1/2 p-4 bg-fill-secondary ltr:text-left rtl:text-right ltr:last:rounded-tr-md rtl:last:rounded-tl-md">
              {t('text-total')}
            </th>
          </tr>
        </thead>
        <tbody>
          {data?.order_items?.map((product: any, index: any) => (
            <OrderItemCard key={index} product={product} />
          ))}
        </tbody>
        <tfoot>
          <tr className="odd:bg-fill-secondary">
            <td className="p-4">{t('text-sub-total')}:</td>
            <td className="p-4">{t('AUD')} {data?.sub_total}</td>
          </tr>
          <tr className="odd:bg-fill-secondary">
            <td className="p-4">{t('text-shipping')}:</td>
            <td className="text-[17px] font-normal p-4">{t('AUD')} {data?.shipping_charge ?? t('no-data-available')}</td>
          </tr>
          <tr className="odd:bg-fill-secondary">
            <td className="p-4">{t('text-payment-method')}:</td>
            <td className="p-4">{data?.payment_option}</td>
          </tr>
          <tr className="odd:bg-fill-secondary">
            <td className="p-4">{t('text-total')}:</td>
            <td className="p-4">{t('AUD')} {data?.total ?? t('no-data-available')}</td>
          </tr>
          <tr className="odd:bg-fill-secondary">
            <td className="p-4">{t('text-order-status')}:</td>
            <td className="p-4">{data?.orderStatus ?? t('no-data-available')}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default OrderDetails;
