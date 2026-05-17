import usePrice from '@framework/product/use-price';
import Image from '@components/ui/image';
import { viewOrder } from 'src/api/baseUrl';
import {useState} from 'react'

export const OrderDetailsContent: React.FC<{ item?: any }> = ({ item }) => {

  const [imageError, setImageError] = useState(false);
  const getImageSrc = (productImage: string) => {
    const apiImageUrl = `${viewOrder}/uploads/${productImage}`;
    const localImageUrl = "/assets/images/trymefashionhublogo.png"
    return imageError ? localImageUrl : apiImageUrl;
  };

  const { price } = usePrice({
    amount: item.price,
    currencyCode: 'USD',
  });
  return (
    <div className="relative grid grid-cols-12 py-2 pb-0 border-b border-solid border-border-base text-[12px] md:text-[14px]">
      <div className="self-center col-span-2">
        <Image
           src={getImageSrc(item?.productImage!)}
          alt={item?.name || 'Product Image'}
          width="60"
          height="60"
          quality={100}
          className="object-cover"
          onError={() => setImageError(true)}
        />
      </div>
      <div className="self-center col-span-5">
        <h2 className="text-brand-dark">{item?.product_id?.product_name}</h2>
      </div>
      <div className="self-center col-span-3 text-center md:ltr:text-left md:rtl:text-right">
        {typeof item.quantity === 'number' && <p>{item.quantity}x</p>}
      </div>
      <div className="self-center col-span-2">
        { <p>A${item?.subTotal}</p>}
      </div>
    </div>
  );
};
