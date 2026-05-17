import Scrollbar from '@components/ui/scrollbar';
import { useCart } from '@contexts/cart/cart.context';
import { useUI } from '@contexts/ui.context';
import usePrice from '@framework/product/use-price';
import { IoClose } from 'react-icons/io5';
import CartItem from './cart-item';
import EmptyCart from './empty-cart';
import Link from '@components/ui/link';
import { ROUTES } from '@utils/routes';
import cn from 'classnames';
import { useTranslation } from 'next-i18next';
import Heading from '@components/ui/heading';
import Text from '@components/ui/text';
import DeleteIcon from '@components/icons/delete-icon';
import { availableCartApi, deleteCartApi, listofCartApi } from '../../api/cartApi';
import { useEffect, useState } from 'react';
import { getCartToken } from '@utils/auth-check';
import { ResponseStatusEnum } from '@utils/enums';
import { toast } from 'react-toastify';
import useWindowSize from '@utils/use-window-size';
import SidebarCartLoader from '@components/ui/loaders/sidebar-cart-loader';
import { useLoading } from '@components/checkout/checkout-context';

export interface CartData {
  id: number,
  variantId: number,
  cartLineItemId: number,
  name: string,
  productId: number,
  image: string,
  price: number,
  quantity: number,
  itemTotal: number,
  product_id: number,
  variantSize: string,
  product_variant_id: number,
  product_variant_price: number,
  discountRate: number,
}
interface CartResponse {
  id: number,
  variantId: number,
  cartLineItemId: number,
  productName: string,
  productId: number,
  productImage: string,
  variantPrice: number,
  mrp: number,
  quantity: number,
  subTotal: number,
  variantSize: string,
  discountPrice: number,
  discountRate: number,
}
interface CartList {
  listCart: CartResponse,
  total: number;
}

export default function Cart() {
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useTranslation('common');
  const { closeDrawer, openDrawer } = useUI();
  const { setCount, cartList, setCartList } = useLoading();
  const { isEmpty, resetCart } = useCart();
  const { price: cartTotal } = usePrice({
    amount: cartList?.total!,
    currencyCode: 'AUD',
  });

  const [storeData, setStoreData] = useState([]);

  const getToken = getCartToken();
  if (typeof window !== 'undefined') {
    var token = sessionStorage.getItem('CartToken');
  }
  if (typeof window !== 'undefined') {
    var loggedInToken = sessionStorage.getItem('token');
  }
  if (typeof window !== 'undefined') {
    var id = sessionStorage.getItem('id');
  }
  const { width } = useWindowSize();

  const LISTOFCART = () => {
    let payload = {
      cart_token: getToken
    };

    setIsLoading(true);
    listofCartApi(payload)
      .then((response) => {
        if (!response.data) {
          resetCart();
        }

        const outputData = response?.data?.listCart?.map((item: CartResponse) => {
          return {
            id: item?.id,
            variantId: item.variantId,
            cartLineItemId: item?.cartLineItemId,
            name: item.productName,
            productId: item.productId,
            image: item?.productImage,
            price: item.variantPrice ?? item.mrp,
            quantity: item.quantity,
            itemTotal: item?.subTotal,
            product_id: item?.productId,
            product_variant_id: item?.variantId,
            product_variant_price: item?.variantPrice,
            variantSize: item?.variantSize,
            discountPrice: item?.discountPrice,
            discountRate: item?.discountRate
          };
        });

        setStoreData(outputData);
        setCartList(response?.data)
      })
      .catch((err) => {
        toast.error(err);
      })
      .finally(() => {
        setIsLoading(false);
      })
  };

  const fetchCount = () => {
    var userToken = sessionStorage.getItem('token');
    let data;
    if (userToken) {
      data = {
        customer_id: parseInt(id)
      };
    } else {
      data = {
        cart_token: token
      };
    }
    availableCartApi(data)
      .then((resp) => {
        setCount(resp.data.totalQuantity)
      })
      .catch((err) => {
        toast.error(err)
      })
  }

  const deleteAll = () => {
    const payload = {
      cart_token: loggedInToken === null ? getToken : token,
    };
    deleteCartApi(payload)
      .then((response) => {
        if (response?.statusCode && ResponseStatusEnum.SUCCESS.includes(response?.statusCode)) {
          resetCart();
          setCartList({});
          LISTOFCART();
          toast.success(response?.message, {
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
          fetchCount();
        } else {
          toast.error(response?.message, {
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
        }
      })
      .catch((error) => {
        toast?.error(error?.response?.data?.message);
      })
      .finally(() => {
      });
  };

  useEffect(() => {
    if (openDrawer)
      LISTOFCART();
  }, [openDrawer]);

  return (
    <div className="flex flex-col justify-between w-full h-full">
      <div className="relative flex items-center justify-between w-full border-b ltr:pl-5 rtl:pr-5 md:ltr:pl-7 md:rtl:pr-7 border-border-base">
        <Heading variant="titleMedium">{t('text-shopping-cart')}</Heading>
        <div className="flex items-center">
          {!isEmpty && (
            <button
              className="flex flex-shrink items-center text-15px transition duration-150 ease-in focus:outline-none text-brand-dark opacity-50 hover:opacity-100 ltr:-mr-1.5 rtl:-ml-1.5"
              aria-label={t('text-clear-all')}
              onClick={deleteAll}
            >
              <DeleteIcon />
              <span className="ltr:pl-1 lg:rtl:pr-1">
                {t('text-clear-all')}
              </span>
            </button>
          )}

          <button
            className="flex items-center justify-center px-4 py-6 text-2xl transition-opacity md:px-6 lg:py-7 focus:outline-none text-brand-dark hover:opacity-60"
            onClick={closeDrawer}
            aria-label="close"
          >
            <IoClose />
          </button>
        </div>
      </div>
      {isLoading ? (
        <Scrollbar className="flex-grow w-full cart-scrollbar">
          <div className='d-flex justify-center w-full px-5 md:px-7 pt-5'>
            <SidebarCartLoader />
            <SidebarCartLoader />
            <SidebarCartLoader />
          </div>
        </Scrollbar>
      ) : (
        storeData?.length ? (
          <Scrollbar className="flex-grow w-full cart-scrollbar">
            <div className="w-full px-5 md:px-7">
              {storeData.map((item: CartData) => (
                <CartItem item={item} key={item.variantId} LISTOFCART={LISTOFCART} />
              ))}
            </div>
          </Scrollbar>
        ) : (
          <EmptyCart />
        )
      )}

      <div className="px-5 pt-5 pb-5 border-t border-border-base md:px-7 md:pt-6 md:pb-6">
        {/* <div className="flex items-start mt-4 ltr:pr-3 rtl:pl-3">
          <div className="flex-1">
            <Heading className="mb-2.5">{t('text-discount')}:</Heading>
          </div>
          <div className="shrink-0 font-semibold text-base md:text-lg text-brand-dark -mt-0.5 min-w-[80px] ltr:text-right rtl:text-left">
            {cartTotal}
          </div>
        </div>
        <div className="flex pb-5 md:pb-7">
          <div className="ltr:pr-3 rtl:pl-3">
            <Heading className="mb-2.5">{t('text-sub-total')}:</Heading>
            <Text className="leading-6">
              {t('text-cart-final-price-discount')}
            </Text>
          </div>
          <div className="shrink-0 font-semibold text-base md:text-lg text-brand-dark -mt-0.5 min-w-[80px] ltr:text-right rtl:text-left">
            {cartTotal}
          </div>
        </div> */}
        <div className="flex flex-col pb-5 md:pb-7">
          {/* Discount Row comment is required */}
          {/* <div className="flex items-start  ltr:pr-3 rtl:pl-3">
            <div className="flex-1">
              <Heading className="mb-2.5">{t('Discount')}:</Heading> */}
              {/* Uncomment if description is needed */}
              {/* <Text className="leading-6">{t('text-cart-discount-description')}</Text> */}
            {/* </div>
            <div className="shrink-0 font-semibold text-base md:text-lg text-brand-dark -mt-0.5 min-w-[80px] ltr:text-right rtl:text-left">
              {cartList?.listCart?.[0]?.discountPrice ?? 0} %
            </div>
          </div> */}

          {/* Sub-Total Row */}
          <div className="flex items-start mt-1 ltr:pr-3 rtl:pl-3">
            <div className="flex-1">
              <Heading className="mb-2.5">{t('text-sub-total')}:</Heading>
              <Text className="leading-6">{t('text-cart-final-price-discount')}</Text>
            </div>
            <div className="shrink-0 font-semibold text-base md:text-lg text-brand-dark -mt-0.5 min-w-[80px] ltr:text-right rtl:text-left">
              {cartTotal || 0}
            </div>
          </div>
        </div>

        <div className="flex flex-col" onClick={closeDrawer}>
          <Link
            href={isEmpty === false ? ROUTES.CHECKOUT : '/'}
            className={cn(
              'w-full px-5 py-3 md:py-4 flex items-center justify-center bg-heading rounded font-semibold text-sm sm:text-15px text-brand-light bg-brand focus:outline-none transition duration-300 hover:bg-opacity-90',
              {
                'cursor-not-allowed !text-brand-dark !text-opacity-25 bg-fill-four hover:bg-fill-four':
                  isEmpty,
              }
            )}
          >
            <span className="py-0.5">{t('text-proceed-to-checkout')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
