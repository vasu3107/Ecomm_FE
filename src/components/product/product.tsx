import { useEffect, useState } from 'react';
import Button from '@components/ui/button';
import Counter from '@components/ui/counter';
import { useRouter } from 'next/router';
import { ROUTES } from '@utils/routes';
import useWindowSize from '@utils/use-window-size';
import { useCart } from '@contexts/cart/cart.context';
import ProductAttributes from '@components/product/product-attributes';
import isEmpty from 'lodash/isEmpty';
import { toast } from 'react-toastify';
import ThumbnailCarousel from '@components/ui/carousel/thumbnail-carousel';
import { useTranslation } from 'next-i18next';
import Image from '@components/ui/image';
import CartIcon from '@components/icons/cart-icon';
import { IoIosHeart, IoIosHeartEmpty } from 'react-icons/io';
import TagLabel from '@components/ui/tag-label';
import LabelIcon from '@components/icons/label-icon';
import { IoArrowRedoOutline } from 'react-icons/io5';
import SocialShareBox from '@components/ui/social-share-box';
import ProductDetailsTab from '@components/product/product-details/product-tab';
import VariationPrice from './variation-price';
import {
  addToWishListApi,
  removeWishlistApi,
  viewProductApi,
} from 'src/api/productApi';
import { catalogImageBaseURL, websiteURL } from 'src/api/baseUrl';
import Alert from '@components/ui/alert';
import { addCartApi, availableCartApi } from 'src/api/cartApi';
import { getCartToken, setCartToken } from '@utils/auth-check';
import { ResponseStatusEnum } from '@utils/enums';
import { useLoading } from '@components/checkout/checkout-context';
import { ProductSizeChart } from './product-size-chart';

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
  price: number;
  sale_price: number;
  tag: ProductTag[];
  variants: ProductVariant[];
  image: string;
  discount: number;
  sub_category_id: {
    id: number;
    sub_category_name: string;
  };
  productCode: string;
}
interface props {
  setSubCategoryId: Function;
  setProductId: Function;
}

if (typeof window !== 'undefined') {
  var id = sessionStorage.getItem('id');
}
interface viewPropsProductData {
  category_id: {
    id: number;
    category_name: string;
    size_chart_image: string;
  };
}

const ProductSingleDetails = ({ setSubCategoryId, setProductId }: props) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { slug } = router.query;
  const { width } = useWindowSize();
  const [data, setData] = useState<Data | null>(null);
  const [viewPropsProductData, setViewPropsProductData] =
    useState<viewPropsProductData>();
  const [viewProductImages, setViewProductImages] = useState<Array<any>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { addItemToCart, isInCart, getItemFromCart } = useCart();
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] =
    useState<ProductVariant | null>(null);
  const [favorite, setFavorite] = useState<boolean>(false);
  const [addToCartLoader, setAddToCartLoader] = useState<boolean>(false);
  const [addToWishlistLoader, setAddToWishlistLoader] =
    useState<boolean>(false);
  const [shareButtonStatus, setShareButtonStatus] = useState<boolean>(false);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const { count, setCount } = useLoading();
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);
  const getImageSrc = () => {
    const localImageUrl = '/assets/images/trymefashionhublogo.png';
    return localImageUrl;
  };

  const productUrl = `${websiteURL}${ROUTES.PRODUCT}/${router.query.slug}`;

  const fetchCount = (cartToken: any) => {
    var userToken = sessionStorage.getItem('token');
    let data;
    if (userToken) {
      data = {
        customer_id: parseInt(id as string),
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
        setData({
          id: data?.id,
          name: data?.product_name,
          slug: data?.product_name,
          description: data?.product_description,
          gallery: data?.product_images,
          price: response?.data?.priceRange,
          sale_price: parseInt(data?.sale_rate),
          discount: data?.sale_rate_discount,
          tag: data?.product_tag,
          variants: data?.product_variant,
          image: data?.icon,
          productCode: data?.code,
          sub_category_id: data?.sub_category_id?.id,
        });
        setDiscountPercentage(response?.data?.discountRate);
        setFavorite(response?.data?.inWishlist);
        setSubCategoryId(response?.data?.productData?.sub_category_id?.id);
        setProductId(response?.data?.productData?.id);
      })
      .catch((err) => {
        setData(null);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };
  useEffect(() => {
    const filterProductImages =
      data?.gallery?.filter((item: any) => {
        return (
          item?.color_id?.color_name.toUpperCase() ===
          selectedVariants?.color.toUpperCase()
        );
      }) || [];

    setViewProductImages(filterProductImages);
  }, [selectedVariants?.color]);
  useEffect(() => {
    setIsLoading(true);
    if (typeof slug === 'string') {
      viewProduct(parseInt(slug));
    }
    if (sessionStorage) setAuthToken(sessionStorage.getItem('token'));
  }, [slug]);

  const handleChange = () => {
    setShareButtonStatus(!shareButtonStatus);
  };

  let maxPrice: number | undefined;
  let minPrice: number | undefined;

  if (data?.variants && data.variants.length > 0) {
    maxPrice = data.variants.reduce((acc, variant) => {
      return Math.max(acc, variant.sale_rate);
    }, data.variants[0].sale_rate);

    minPrice = data.variants.reduce((acc, variant) => {
      return Math.min(acc, variant.sale_rate);
    }, data.variants[0].sale_rate);
  } else {
    maxPrice = undefined;
    minPrice = undefined;
  }

  if (isLoading) return <p>Loading...</p>;
  if (!data)
    return (
      <div className="col-span-full p-10">
        <Alert message={t('text-no-record-found')} />
      </div>
    );

  const isSelected = !isEmpty(
    selectedVariants?.color && selectedVariants?.size
  );

  const getToken = getCartToken();
  if (typeof window !== 'undefined') {
    var token = sessionStorage.getItem('CartToken');
  }
  if (typeof window !== 'undefined') {
    var loggedInToken = sessionStorage.getItem('token');
  }

  const AddCart = () => {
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
          addItemToCart(response?.data, selectedQuantity);
          setCartToken(response?.data?.token);
          toast.success(response?.message, {
            progressClassName: 'fancy-progress-bar',
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
          fetchCount(response?.data?.token);
          if (!loggedInToken) {
            setCount(response?.data?.cartLineItemCount);
          }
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
  };

  function addToCart() {
    setAddToCartLoader(true);
    AddCart();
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
            toast.error(res.message, {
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
            toast.error(res.message, {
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

  const hashTag = data?.tag ? data.tag.length > 0 : false;
  const priceDisplay = isEmpty(data?.variants) && (
    <div className="flex items-center mt-5">
      <div className="text-brand-dark font-bold text-base md:text-xl xl:text-[22px]">
        {data?.price}
      </div>
      {data?.discount ? (
        <>
          <del className="text-sm text-opacity-50 md:text-15px ltr:pl-3 rtl:pr-3 text-brand-dark ">
            {data.sale_price}
          </del>
          <span className="inline-block rounded font-bold text-xs md:text-sm bg-brand-tree bg-opacity-20 text-brand-tree uppercase px-2 py-1 ltr:ml-2.5 rtl:mr-2.5">
            {data.discount} {t('text-off')}
          </span>
        </>
      ) : null}
    </div>
  );

  return (
    <div className="pt-6 pb-2 md:pt-7">
      <div className="grid-cols-10 lg:grid gap-7 2xl:gap-8">
        <div className="col-span-5 mb-6 overflow-hidden xl:col-span-6 md:mb-8 lg:mb-0">
          {viewProductImages?.length ? (
            <ThumbnailCarousel
              gallery={viewProductImages}
              thumbnailClassName="xl:w-[700px] 2xl:w-[900px]"
              galleryClassName="xl:w-[150px] 2xl:w-[170px]"
            />
          ) : (
            <div className="flex items-center justify-center w-auto">
              <Image
                src={getImageSrc()}
                alt={data?.name}
                width={900}
                height={680}
                onError={() => setImageError(true)}
              />
            </div>
          )}
        </div>

        <div className="flex flex-col col-span-5 shrink-0 xl:col-span-4 xl:ltr:pl-2 xl:rtl:pr-2">
          <div className="pb-3 lg:pb-5">
            <div className="md:mb-2.5 block -mt-1.5">
              <h2 className="text-lg font-medium transition-colors duration-300 text-brand-dark md:text-xl xl:text-2xl">
                {data?.name}
              </h2>
              <h6 className="text-left">{data?.productCode}</h6>
            </div>
            {!isEmpty(data?.variants) && (
              <VariationPrice
                selectedVariants={selectedVariants}
                minPrice={minPrice}
                maxPrice={maxPrice}
                discountRate={discountPercentage}
              />
            )}
            {priceDisplay}
          </div>
          {data?.variants && (
            <ProductAttributes
              variations={data.variants}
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
              type="button"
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
                  onClick={() => addToWishlist(data.id)}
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
                {viewPropsProductData?.category_id?.size_chart_image !== '' && (
                  <ProductSizeChart
                    sizeChartImage={
                      viewPropsProductData?.category_id?.size_chart_image
                    }
                  />
                )}
              </div>
            </div>
          </div>
          {hashTag && (
            <ul className="pt-5 xl:pt-6">
              <li className="relative inline-flex items-center justify-center text-sm md:text-15px text-brand-dark text-opacity-80 ltr:mr-2 rtl:ml-2 top-1">
                <LabelIcon className="ltr:mr-2 rtl:ml-2" /> {t('text-tags')}:
              </li>
              {data?.tag?.map((item: any) => (
                <li className="inline-block p-[3px]" key={`tag-${item.id}`}>
                  <TagLabel data={item} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <ProductDetailsTab discription={`${data?.description}`} />
    </div>
  );
};

export default ProductSingleDetails;
