import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import isEmpty from 'lodash/isEmpty';
import { ROUTES } from '@utils/routes';
import Button from '@components/ui/button';
import Counter from '@components/ui/counter';
import { useCart } from '@contexts/cart/cart.context';
import ProductAttributes from '@components/product/product-attributes';
import { useTranslation } from 'next-i18next';
import ThumbnailCarousel from '@components/ui/carousel/thumbnail-carousel';
import Image from '@components/ui/image';
import CartIcon from '@components/icons/cart-icon';
import Heading from '@components/ui/heading';
import Text from '@components/ui/text';
import TagLabel from '@components/ui/tag-label';
import LabelIcon from '@components/icons/label-icon';
import { IoArrowRedoOutline } from 'react-icons/io5';
import RelatedProductFeed from '@components/product/feeds/related-product-feed';
import SocialShareBox from '@components/ui/social-share-box';
import { IoIosHeart, IoIosHeartEmpty } from 'react-icons/io';
import { toast } from 'react-toastify';
import useWindowSize from '@utils/use-window-size';
import {
  useModalAction,
  useModalState,
} from '@components/common/modal/modal.context';
import CloseButton from '@components/ui/close-button';
import VariationPrice from './variation-price';
import {
  addToWishListApi,
  removeWishlistApi,
  viewProductApi,
} from 'src/api/productApi';
import { BeatLoader } from 'react-spinners';
import Alert from '@components/ui/alert';
import { websiteURL } from 'src/api/baseUrl';
import { setCartToken, getCartToken, setProductName } from '@utils/auth-check';
import { addCartApi, availableCartApi } from 'src/api/cartApi';
import { ResponseStatusEnum } from '@utils/enums';
import { useLoading } from '@components/checkout/checkout-context';
import { ProductSizeChart } from './product-size-chart';

const breakpoints = {
  '1536': {
    slidesPerView: 6,
  },
  '1280': {
    slidesPerView: 5,
  },
  '1024': {
    slidesPerView: 4,
  },
  '640': {
    slidesPerView: 3,
  },
  '360': {
    slidesPerView: 2,
  },
  '0': {
    slidesPerView: 1,
  },
};

interface ProductVariant {
  id: number;
  sale_rate: number;
  color: string;
  size: string;
  quantity: number;
  variant_description: string;
}

interface ProductImage {
  id: number;
  image: string;
  status: boolean;
}

interface ProductTag {
  id: number;
  tag_id: {
    name: string;
  };
}
interface Data {
  id: number;
  name: string;
  slug: string;
  description: string;
  gallery: ProductImage[];
  sale_price: number;
  tag: ProductTag[];
  variations: ProductVariant[];
  image: string;
  sub_category_id: {
    id: number;
    sub_category_name: string;
  };
  discount: number;
  productCode: string;
}

interface viewPropsProductData {
  category_id: {
    id: number;
    category_name: string;
    size_chart_image?: string | undefined;
  };
}

export default function ProductPopup() {
  const { t } = useTranslation('common');
  const { data } = useModalState();
  const { width } = useWindowSize();
  const [viewProductdata, setViewProductdata] = useState<Data | null | any>(
    null
  );
  const [viewPropsProductData, setViewPropsProductData] =
    useState<viewPropsProductData>();
  const [viewProductImages, setViewProductImages] = useState<Array<any>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { closeModal } = useModalAction();
  const router = useRouter();
  const { addItemToCart, isInCart, getItemFromCart, isInStock } = useCart();
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] =
    useState<ProductVariant | null>(null);
  const [addToCartLoader, setAddToCartLoader] = useState<boolean>(false);
  const [favorite, setFavorite] = useState<boolean>(false);
  const [discountPercentage, setDiscountPercentage] = useState<number | undefined>(0);
  const [addToWishlistLoader, setAddToWishlistLoader] =
    useState<boolean>(false);
  const [shareButtonStatus, setShareButtonStatus] = useState<boolean>(false);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const { count, setCount } = useLoading();
  const localImageUrl = '/assets/images/trymefashionhublogo.png';

  const getImageSrc = (productImage: string) => {
    return '/assets/images/trymefashionhublogo.png';
  };

  if (typeof window !== 'undefined') {
    var uid = sessionStorage.getItem('id');
  }

  const fetchCount = (cartToken: any) => {
    var userToken = sessionStorage.getItem('token');
    let data;
    if (userToken) {
      data = {
        customer_id: parseInt(uid as string),
      };
    } else {
      data = {
        cart_token: cartToken,
      };
    }
    availableCartApi(data)
      .then((resp) => {
        setCount(resp?.data?.totalQuantity);
      })
      .catch((err) => {
        toast.error(err);
      });
  };

  const viewProduct = (id: number) => {
    viewProductApi(id)
      .then((response) => {
        const data = response?.data?.productData;
        setViewPropsProductData(response?.data?.productData);
        setViewProductdata({
          id: data?.id,
          name: data?.product_name,
          slug: data?.product_name,
          description: data?.product_description,
          gallery: data?.product_images,
          sale_price: parseInt(data?.sale_rate),
          discount: data?.sale_rate_discount,
          tag: data?.product_tag,
          variations: data?.product_variant,
          image: data?.icon,
          sub_category_id: data?.sub_category_id,
          productCode: data?.code,
        });
        setFavorite(response?.data?.inWishlist);
        setDiscountPercentage(response?.data?.discountRate);
      })
      .catch((err) => {
        setViewProductdata(null);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };
  useEffect(() => {
    setIsLoading(true);
    if (data?.id) {
      viewProduct(data?.id);
    }
    if (sessionStorage) setAuthToken(sessionStorage.getItem('token'));
  }, []);

  useEffect(() => {
    const filterProductImages =
      viewProductdata?.gallery?.filter((item: any) => {
        return (
          item?.color_id?.color_name.toUpperCase() ===
          selectedVariants?.color.toUpperCase()
        );
      }) || [];

    setViewProductImages(filterProductImages);
  }, [selectedVariants?.color]);

  const {
    id,
    slug,
    image,
    name,
    description,
    gallery,
    tag,
    variations,
    sale_price,
    discount,
    sub_category_id,
    productCode,
  } = viewProductdata ?? {};

  const productUrl = `${websiteURL}${ROUTES.PRODUCT}/${slug}`;
  const handleChange = () => {
    setShareButtonStatus(!shareButtonStatus);
  };

  let maxPrice: number | undefined;
  let minPrice: number | undefined;

  if (variations && variations.length > 0) {
    maxPrice = variations.reduce((acc: any, variant: any) => {
      return Math.max(acc, variant.sale_rate);
    }, variations[0].sale_rate);

    minPrice = variations.reduce((acc: any, variant: any) => {
      return Math.min(acc, variant.sale_rate);
    }, variations[0].sale_rate);
  } else {
    maxPrice = undefined;
    minPrice = undefined;
  }

  const isSelected = !isEmpty(
    selectedVariants?.color && selectedVariants?.size
  );
  const getToken = getCartToken();
  if (typeof window !== 'undefined') {
    var loggedInToken = sessionStorage.getItem('token');
  }
  if (typeof window !== 'undefined') {
    var token = sessionStorage.getItem('CartToken');
  }

  function addToCart() {
    setAddToCartLoader(true);
    const payload = {
      cart_token: loggedInToken ? token : getToken,
      product_id: data?.id,
      product_variant_id: selectedVariants?.id,
      quantity: selectedQuantity,
    };

    addCartApi(payload)
      .then((response) => {
        if (
          response?.statusCode &&
          ResponseStatusEnum.SUCCESS.includes(response?.statusCode)
        ) {
          setCartToken(response?.data?.token);
          addItemToCart(data, selectedQuantity);
          toast.success(response?.message, {
            progressClassName: 'fancy-progress-bar',
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
          if (!loggedInToken) {
            setCount(response?.data?.cartLineItemCount);
          }
          fetchCount(response?.data?.token);
        } else {
          toast.error(response?.message, {
            progressClassName: 'fancy-progress-bar',
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
        }
      })
      .catch((err) => {
        toast.error(err.message, {
          progressClassName: 'fancy-progress-bar',
          position: width! > 768 ? 'bottom-right' : 'top-right',
          autoClose: 1500,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      })
      .finally(() => {
        setAddToCartLoader(false);
      });
  }

  function addToWishlist(id: number) {
    setAddToWishlistLoader(true);
    if (!favorite) {
      const payload = {
        product_id: id,
        product_variant_id: selectedVariants?.id,
      };

      addToWishListApi(payload)
        .then((res) => {
          if (
            res?.statusCode &&
            ResponseStatusEnum.SUCCESS.includes(res?.statusCode)
          ) {
            setFavorite(!favorite);
            toast.success('Product is added in wishlist successfully.', {
              progressClassName: 'fancy-progress-bar',
              position: width! > 768 ? 'bottom-right' : 'top-right',
              autoClose: 1500,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
            });
          } else {
            toast.error(res?.message, {
              progressClassName: 'fancy-progress-bar',
              position: width! > 768 ? 'bottom-right' : 'top-right',
              autoClose: 1500,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
            });
          }
        })
        .catch((err) => {
          toast.error(err.message, {
            progressClassName: 'fancy-progress-bar',
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
        })
        .finally(() => {
          setAddToWishlistLoader(false);
        });
    } else {
      removeWishlistApi(id)
        .then((res) => {
          if (
            res?.statusCode &&
            ResponseStatusEnum.SUCCESS.includes(res?.statusCode)
          ) {
            setFavorite(!favorite);
            toast.success('Product is deleted from wishlist successfully.', {
              progressClassName: 'fancy-progress-bar',
              position: width! > 768 ? 'bottom-right' : 'top-right',
              autoClose: 1500,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
            });
          } else {
            toast.error(res?.message, {
              progressClassName: 'fancy-progress-bar',
              position: width! > 768 ? 'bottom-right' : 'top-right',
              autoClose: 1500,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
            });
          }
        })
        .catch((err) => {
          toast.error(err.message, {
            progressClassName: 'fancy-progress-bar',
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
        })
        .finally(() => {
          setAddToWishlistLoader(false);
        });
    }
  }

  function navigateToProductPage() {
    closeModal();
    setProductName(name as string);
    router.push(`${ROUTES.PRODUCT}/${id}`);
  }

  useEffect(() => setSelectedQuantity(1), [data.id]);
  if (isLoading) {
    return <BeatLoader color="#36d7b7" />;
  }

  const productDescription =
    description?.split(' ').slice(0, 40).join(' ') ?? '';

  return (
    <div className="md:w-[600px] lg:w-[940px] xl:w-[1180px] 2xl:w-[1360px] mx-auto p-1 lg:p-0 xl:p-3 bg-brand-light rounded-md">
      <CloseButton onClick={closeModal} />
      {!viewProductdata ? (
        <div className="col-span-full p-10">
          <Alert message={t('text-no-record-found')} />
        </div>
      ) : (
        <div className="overflow-hidden">
          <div className="px-4 pt-4 md:px-6 lg:p-8 2xl:p-10 mb-9 lg:mb-2 md:pt-7 2xl:pt-10">
            <div className="items-start justify-between lg:flex">
              <div className="items-center justify-center mb-6 overflow-hidden xl:flex md:mb-8 lg:mb-0">
                {viewProductImages?.length ? (
                  <ThumbnailCarousel gallery={viewProductImages} />
                ) : (
                  <div className="flex items-center justify-center w-auto">
                    <Image
                      src={getImageSrc(localImageUrl!)}
                      alt={name}
                      width={650}
                      height={590}
                      onError={() => setImageError(true)}
                    />
                  </div>
                )}
              </div>

              <div className="shrink-0 flex flex-col lg:ltr:pl-5 lg:rtl:pr-5 xl:ltr:pl-8 xl:rtl:pr-8 2xl:ltr:pl-10 2xl:rtl:pr-10 lg:w-[430px] xl:w-[470px] 2xl:w-[480px]">
                <div className="pb-5">
                  <button
                    className="mb-2 md:mb-2.5 block -mt-1.5"
                    onClick={navigateToProductPage}
                    type="button"
                  >
                    <h2 className="text-lg font-medium transition-colors duration-300 text-brand-dark md:text-xl xl:text-2xl hover:text-brand">
                      {name}
                    </h2>
                    <h6 className="text-left">{productCode}</h6>
                  </button>
                  {!isEmpty(variations) && (
                    <VariationPrice
                      selectedVariants={selectedVariants}
                      minPrice={minPrice}
                      maxPrice={maxPrice}
                      discountRate={discountPercentage}
                    />
                  )}
                </div>

                {variations && (
                  <ProductAttributes
                    variations={variations}
                    selectedVariants={selectedVariants}
                    setSelectedVariants={setSelectedVariants}
                  />
                )}

                <div className="pb-2">
                  {selectedVariants?.color && selectedVariants?.size && (
                    <span className="text-sm font-medium text-yellow">
                      {selectedVariants?.quantity > 0
                        ? `${
                            t('text-only') +
                            ' ' +
                            selectedVariants?.quantity +
                            ' ' +
                            t('text-left-item')
                          }`
                        : t('text-out-stock')}
                    </span>
                  )}
                </div>

                <div className="pt-1.5 lg:pt-3 xl:pt-4 space-y-2.5 md:space-y-3.5">
                  <Counter
                    variant="single"
                    value={selectedQuantity}
                    onIncrement={() => setSelectedQuantity((prev) => prev + 1)}
                    onDecrement={() =>
                      setSelectedQuantity((prev) => (prev !== 1 ? prev - 1 : 1))
                    }
                    disabled={
                      isInCart(selectedVariants?.id!)
                        ? getItemFromCart(selectedVariants?.id!).quantity +
                            selectedQuantity >=
                          Number(selectedVariants?.quantity)
                        : selectedQuantity >= Number(selectedVariants?.quantity)
                    }
                  />
                  <Button
                    onClick={addToCart}
                    className="w-full px-1.5"
                    disabled={
                      !isSelected ||
                      addToCartLoader ||
                      selectedVariants?.quantity === 0 ||
                      selectedVariants?.quantity === undefined
                    }
                    loading={addToCartLoader}
                  >
                    <CartIcon color="#ffffff" className="ltr:mr-3 rtl:ml-3" />
                    {t('text-add-to-cart')}
                  </Button>
                  <div className="grid grid-cols-2 gap-2.5 items-center">
                    {authToken ? (
                      <Button
                        variant="border"
                        onClick={() => addToWishlist(id!)}
                        loading={addToWishlistLoader}
                        className={`group hover:text-brand ${
                          favorite === true && 'text-brand'
                        }`}
                      >
                        {favorite === true ? (
                          <IoIosHeart className="text-2xl md:text-[26px] ltr:mr-2 rtl:ml-2 transition-all" />
                        ) : (
                          <IoIosHeartEmpty className="text-2xl md:text-[26px] ltr:mr-2 rtl:ml-2 transition-all group-hover:text-brand" />
                        )}

                        {t('text-wishlist')}
                      </Button>
                    ) : null}
                    <div className="relative group">
                      <Button
                        variant="border"
                        className={`w-full hover:text-brand ${
                          shareButtonStatus === true && 'text-brand'
                        }`}
                        onClick={handleChange}
                      >
                        <IoArrowRedoOutline className="text-2xl md:text-[26px] ltr:mr-2 rtl:ml-2 transition-all group-hover:text-brand" />
                        {t('text-share')}
                      </Button>
                      <SocialShareBox
                        className={`absolute z-10 ltr:right-0 rtl:left-0 w-[300px] md:min-w-[400px] transition-all duration-300 ${
                          shareButtonStatus === true
                            ? 'visible opacity-100 top-full'
                            : 'opacity-0 invisible top-[130%]'
                        }`}
                        shareUrl={productUrl}
                      />
                    </div>
                    {authToken && <div className="col-6"></div>}
                    <div className="flex justify-end">
                      {viewPropsProductData?.category_id?.size_chart_image !==
                        '' && (
                        <ProductSizeChart
                          sizeChartImage={
                            viewPropsProductData?.category_id?.size_chart_image
                          }
                        />
                      )}
                    </div>
                  </div>
                </div>
                {tag && (
                  <ul className="pt-5 xl:pt-6">
                    <li className="relative inline-flex items-center justify-center text-sm md:text-15px text-brand-dark text-opacity-80 ltr:mr-2 rtl:ml-2 top-1">
                      <LabelIcon className="ltr:mr-2 rtl:ml-2" />{' '}
                      {t('text-tags')}:
                    </li>
                    {tag?.map((item: any) => (
                      <li
                        className="inline-block p-[3px]"
                        key={`tag-${item.id}`}
                      >
                        <TagLabel data={item} />
                      </li>
                    ))}
                  </ul>
                )}

                <div className="pt-6 xl:pt-8">
                  <Heading className="mb-3 lg:mb-3.5">
                    {t('text-product-details')}:
                  </Heading>
                  <Text variant="small">
                    <div
                      dangerouslySetInnerHTML={{ __html: productDescription }}
                    />
                  </Text>
                </div>
              </div>
            </div>
          </div>
          <RelatedProductFeed
            carouselBreakpoint={breakpoints}
            className="mb-0.5 md:mb-2 lg:mb-3.5 xl:mb-4 2xl:mb-6"
            subCategoryId={sub_category_id?.id!}
            productId={id!}
          />
        </div>
      )}
    </div>
  );
}
