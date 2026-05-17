import cn from 'classnames';
import Image from '@components/ui/image';
import { useModalAction } from '@components/common/modal/modal.context';
import { useTranslation } from 'next-i18next';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { ROUTES } from '@utils/routes';
import { Eye } from '@components/icons/eye-icon';
import { ProductData } from 'src/pages/search';
import { FC, SyntheticEvent, useState } from 'react';
import { catalogImageBaseURL } from 'src/api/baseUrl';
import usePrice from '@framework/product/use-price';
import { setProductName } from '@utils/auth-check';
import Link from 'next/link';
const AddToCart = dynamic(() => import('@components/product/add-to-cart'), {
  ssr: false,
});

interface ProductProps {
  product: ProductData;
  className?: string;
}
function RenderPopupOrAddToCart({
  data,
  handlePopupView,
}: {
  data: ProductData;
  handlePopupView: Function;
}) {
  const { t } = useTranslation('common');
  const { id, is_product_variant } = data ?? {};
  const { openModal } = useModalAction();
  // below i have remove the functionality of the Plus icon so i need to comment this code.
  // if (is_product_variant) {
  //   return (
  //     <button
  //       className="inline-flex items-center justify-center w-8 h-8 text-4xl rounded-full bg-brand lg:w-10 lg:h-10 text-brand-light focus:outline-none focus-visible:outline-none"
  //       aria-label="Count Button"
  //       onClick={(event) => handlePopupView(event)}
  //     >
  //       <Eye className="w-6 h-6" />
  //     </button>
  //   );
  // }
  // return <AddToCart data={data} />;
  return (
    <button
      className="inline-flex items-center justify-center w-8 h-8 text-4xl rounded-full bg-brand lg:w-10 lg:h-10 text-brand-light focus:outline-none focus-visible:outline-none"
      aria-label="Count Button"
      onClick={(event) => handlePopupView(event)}
    >
      <Eye className="w-6 h-6" />
    </button>
  );
}
const ProductCard: FC<ProductProps> = ({ product, className }) => {
  const {
    id,
    productName,
    priceRange,
    productMRP,
    productImage,
    productCode,
    is_product_variant,
    discountRate,
  } = product ?? {};
  const { openModal, isModalOpen, closeModal } = useModalAction();
  const router = useRouter();
  const { t } = useTranslation('common');
  const [imageError, setImageError] = useState(false);

  const getImageSrc = (productImage: string | null) => {
    if (productImage === null) {
      return '/assets/images/trymefashionhublogo.png';
    }

    const apiImageUrl = `${catalogImageBaseURL}${productImage}`;
    const localImageUrl = '/assets/images/trymefashionhublogo.png';

    return imageError ? localImageUrl : apiImageUrl;
  };

  const { price: basePrice } = usePrice({
    amount: parseInt(productMRP),
    currencyCode: 'AUD',
  });

  let minPrice = '',
    maxPrice = '';
  let priceRangeWithCurrency = '';

  if (typeof priceRange === 'string')
    [minPrice, maxPrice] = (priceRange ?? '')
      .split('-')
      .map((price) => price.trim());

  const { price: min_price } = usePrice({
    amount: parseInt(minPrice),
    currencyCode: 'AUD',
  });

  const { price: max_price } = usePrice({
    amount: parseInt(maxPrice),
    currencyCode: 'AUD',
  });

  const { price: price_range } = usePrice({
    amount: parseInt(priceRange),
    currencyCode: 'AUD',
  });

  if (parseInt(maxPrice)) {
    priceRangeWithCurrency = `${min_price} - ${max_price}`;
  } else if (parseInt(minPrice)) {
    priceRangeWithCurrency = price_range;
  } else {
    priceRangeWithCurrency = basePrice;
  }

  function handlePopupView() {
    if (router.pathname === '/search') {
      setProductName(product?.productName);
      router.push(`${ROUTES.PRODUCT}/${id}`);
      // closeModal();
    } else {
      setProductName(product?.productName);
      router.push(`${ROUTES.PRODUCT}/${id}`);
      // openModal('PRODUCT_VIEW', product);
    }
  }

  const transformKeys = (array: any) => {
    const item = array[0]; // Assuming there's only one item in the array
    const {
      id,
      productName,
      productMRP,
      discountPrice,
      priceRange,
      productImage,
    } = item;
    return {
      id,
      name: productName,
      price: productMRP,
      discountPrice,
      range: priceRange,
      image: productImage,
      quantity: 100,
      slug: 'helo',
      unit: 1,
    };
  };

  const [transformedArray, setTransformedArray] = useState(
    transformKeys([product])
  );

  return (
    <article
      className={cn(
        'flex flex-col group overflow-hidden rounded-md cursor-pointer transition-all duration-300 shadow-card hover:shadow-cardHover relative h-full',
        className
      )}
      onClick={handlePopupView}
      title={productName}
    >
      <div className="relative shrink-0">
        <div className="flex overflow-hidden max-w-[230px] mx-auto transition duration-200 ease-in-out transform group-hover:scale-105 relative">
          <Image
            src={getImageSrc(productImage)}
            alt={productName || 'Product Image'}
            width={230}
            height={350}
            quality={100}
            onError={() => setImageError(true)}
            className="object-fill bg-fill-thumbnail"
          />
        </div>
        <div className="w-full h-full absolute top-0 pt-2.5 md:pt-3.5 px-3 md:px-4 lg:px-[18px] z-10 -mx-0.5 sm:-mx-1">
          <div className="block product-count-button-position">
            {/* <Link href={`${ROUTES.PRODUCT}${product}`}>
              <a target="_blank" rel="noreferrer">
                <Image
                  src={item.image}
                  alt={item.name}
                  height={item.height}
                  width={item.width}
                  className="transform scale-85 md:scale-100"
                />
              </a> 
            </Link> */}
            <RenderPopupOrAddToCart
              data={product}
              handlePopupView={handlePopupView}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col px-3 md:px-4 lg:px-[18px] pb-5 lg:pb-6 lg:pt-1.5 h-full">
        <div className="mb-1 lg:mb-1 -mx-1 flex justify-between items-center">
          <span className="inline-block mx-1 text-sm font-semibold sm:text-15px lg:text-base text-brand-dark">
            {priceRangeWithCurrency}
          </span>
          {discountRate !== 0 && <span className="inline-block rounded font-bold text-[10px] sm:text-xs bg-brand-tree bg-opacity-20 text-brand-tree uppercase px-2 py-1">
            {discountRate ?? 0}% {t('text-off')}
          </span>}
        </div>
        <h2 className="text-brand-dark text-13px sm:text-sm lg:text-15px leading-5 sm:leading-6">
          {productName}
        </h2>
        <div className="align-end text-right product-code mt-2">
          <span className="text-sm">{productCode}</span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
