import { useState } from 'react';
import type { FC } from 'react';
import Image from '@components/ui/image';
import usePrice from '@framework/product/use-price';
import { IoIosHeart } from 'react-icons/io';
import { useTranslation } from 'next-i18next';
import { wishListData } from './wishlist-product';
import { catalogImageBaseURL, websiteURL } from 'src/api/baseUrl';
import { removeWishlistApi } from 'src/api/productApi';
import { toast } from 'react-toastify';
import useWindowSize from '@utils/use-window-size';
import { ROUTES } from '@utils/routes';
import { useRouter } from 'next/router';

interface ProductProps {
  product: wishListData;
  className?: string;
  isLoading: boolean;
  setIsLoading: Function;
  wishList: Function;
}

const WishlistProductCard: FC<ProductProps> = ({ product, className, isLoading, setIsLoading, wishList }) => {
  const { t } = useTranslation('common');
  const { width } = useWindowSize();
  const { productName, productImage,productId } = product ?? {};
  const [imageError, setImageError] = useState(false);
  const router = useRouter();

  const getImageSrc = (productImage: string) => {
    const localImageUrl = "/assets/images/trymefashionhublogo.png";
    if (imageError === true || productImage === null) {
      return localImageUrl;
    }
    return `${catalogImageBaseURL}${productImage}`;
  };

  const { price } = usePrice({
    amount: parseInt(product.price),
    currencyCode: 'AUD',
  });
  const toaster = (message: string) => {
    toast.success(message, {
      progressClassName: 'fancy-progress-bar',
      position: width! > 768 ? 'bottom-right' : 'top-right',
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  }
  function removeWishlist(id: number) {
    setIsLoading(true);
    removeWishlistApi(id).then((res) => {
      toaster('Product is deleted from wishlist successfully.');
    }).catch((err) => {
      toaster(err.message);
    }).finally(() => {
      wishList()
    })
  }
  function handlePopupView() {
      router.push(`${websiteURL}${ROUTES.PRODUCT}/${productId}`)
  }
  return (
    <div className="flex flex-col py-4 border-b md:flex-row border-border-base 2xl:py-5 wishlist-card last:pb-0 first:-mt-8 lg:first:-mt-4 2xl:first:-mt-7">
      <div className="flex ">
        <div className="relative mt-1 shrink-0">
          <div className="flex overflow-hidden max-w-[80px]  transition duration-200 ease-in-out transform group-hover:scale-105">
            <Image
              src={getImageSrc(productImage)}
              alt={productName || 'Product Image'}
              width={80}
              height={80}
              quality={100}
              onError={() => setImageError(true)}
              className="object-cover bg-fill-thumbnail"
            />
          </div>
        </div>

        <div className="flex flex-col ltr:ml-2 rtl:mr-2 2xl:ltr:ml-3.5 2xl:rtl:mr-3.5 h-full">
          <h2 onClick={handlePopupView} className="text-brand-dark text-13px sm:text-sm lg:text-15px leading-5 sm:leading-6 mb-1.5">
            {productName}
          </h2>
          <div className="-mx-1">
            <span className="inline-block mx-1 text-sm font-semibold sm:text-15px lg:text-base text-brand-dark">
              {price}
            </span>
          </div>
        </div>
      </div>
      <div
        className="flex cursor-pointer ltr:ml-auto rtl:mr-auto md:pt-7"
        onClick={() => {
          removeWishlist(product.productId);
        }}
      >
        <IoIosHeart className="text-brand w-5 h-5 mt-0.5" />
        <span className="text-brand ltr:ml-3 rtl:mr-3 font-semibold text-15px -mt-0.5 md:mt-0">
          {t('text-favorited')}
        </span>
      </div>
    </div>
  );
};

export default WishlistProductCard;
