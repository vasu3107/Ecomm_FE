import { Item } from '@contexts/cart/cart.utils';
import Image from '@components/ui/image';
import usePrice from '@framework/product/use-price';
import { useState } from 'react';
import { catalogImageBaseURL } from 'src/api/baseUrl';

export const CheckoutItem: React.FC<{ item: Item }> = ({ item }) => {
const [imageError, setImageError] = useState(false);

const getImageSrc = () => {
  const localImageUrl = "/assets/images/trymefashionhublogo.png";
  if (imageError === true || item?.image === null) {
    return localImageUrl;
  }
  return `${catalogImageBaseURL}${item?.image}`;
};

  const { price } = usePrice({
    amount: item.subTotal,
    currencyCode: 'AUD',
  });
  return (
    <div className="flex items-center py-4 border-b border-border-base ">
      <div className="flex w-16 h-16 border rounded-md border-border-base shrink-0">
        <Image
          src={getImageSrc()}
          onError={() => setImageError(true)}
          alt={'item image'}
          className="rounded-md ltr:mr-5 rtl:ml-5"
          width={64}
          height={64}
        />
      </div>
      <h6 className="font-normal text-15px text-brand-dark ltr:pl-3 rtl:pr-3">
        {item.productName} X {item?.quantity}
      </h6>
      <div className="flex font-normal ltr:ml-auto rtl:mr-auto text-15px text-brand-dark ltr:pl-2 rtl:pr-2 shrink-0">
        {price}
      </div>
    </div>
  );
};
