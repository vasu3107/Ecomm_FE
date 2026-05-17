import Link from '@components/ui/link';
import Image from '@components/ui/image';
import { IoIosCloseCircle } from 'react-icons/io';
import { useCart } from '@contexts/cart/cart.context';
import usePrice from '@framework/product/use-price';
import { ROUTES } from '@utils/routes';
import Counter from '@components/ui/counter';
import { deleteCartApi, updateCartApi } from '../../api/cartApi';
import { getCartToken } from '@utils/auth-check';
import { toast } from 'react-toastify';
import useWindowSize from '@utils/use-window-size';
import { useEffect, useState } from 'react';
import { catalogImageBaseURL } from 'src/api/baseUrl';
import { CartData } from './cart';
import { useLoading } from '@components/checkout/checkout-context';
import { availableCartApi } from '../../api/cartApi';
import { useTranslation } from 'next-i18next';

type CartItemProps = {
  item: CartData;
  LISTOFCART: Function;
};

const CartItem: React.FC<CartItemProps> = ({ item, LISTOFCART }) => {
  const { width } = useWindowSize();
  const { t } = useTranslation('common');
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);
  const { count, setCount } = useLoading();

  const getImageSrc = () => {
    const localImageUrl = "/assets/images/trymefashionhublogo.png";
    if (imageError === true || item?.image === null) {
      return localImageUrl;
    }
    return `${catalogImageBaseURL}${item?.image}`;
  };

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
  const {
    addItemToCart,
    removeItemFromCart,
    clearItemFromCart,
    items,
  } = useCart();

  const { price: totalPrice } = usePrice({
    amount: item?.itemTotal,
    currencyCode: 'AUD',
  });

  useEffect(() => {
    setSelectedQuantity(item?.quantity);
  }, [item?.quantity]);

  const UpdateCart = (item: any) => {
    item.id = item.product_id;

    addItemToCart(item, 1);
    setSelectedQuantity((prev) => prev + 1);
    updateQuantity();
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

  const removeFromCart = (item: CartData) => {
    item.id = item.product_id;
    removeItemFromCart(item.id);
    setSelectedQuantity((prev) => (prev !== 1 ? prev - 1 : 1));
    const payload = {
      cart_token: loggedInToken ? token : getToken || '',
      product_id: item?.product_id,
      product_variant_id: item?.product_variant_id,
      quantity: selectedQuantity - 1,
    };

    updateCartApi(payload).then((response) => {
      LISTOFCART();
      fetchCount();
      if (!loggedInToken) {
        setCount(response?.data?.cartLineItemCount)
      }
    });
  };

  const updateQuantity = () => {
    const payload = {
      cart_token: loggedInToken ? token : getToken,
      product_id: item?.product_id,
      product_variant_id: item?.product_variant_id,
      quantity: selectedQuantity + 1,
    };

    updateCartApi(payload).then((response) => {
      if (response?.statusCode === 400) {
        toast.error(response?.message, {
          position: width! > 768 ? 'bottom-left' : 'top-left',
          autoClose: 1500,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
        LISTOFCART();
      } else {
        LISTOFCART();
        fetchCount();
        if (!loggedInToken) {
          setCount(response?.data?.cartLineItemCount)
        }
      }
    });

  };

  const DeleteCart = (item: CartData) => {

    clearItemFromCart(item.id);
    removeItemFromCart(item.id);
    const payload = {
      cart_token: loggedInToken ? token : getToken,
      cart_line_item_id: item?.cartLineItemId,
    };

    deleteCartApi(payload).then((response) => {
      LISTOFCART();
      toast(response?.message, {
        progressClassName: 'fancy-progress-bar',
        position: width! > 768 ? 'bottom-right' : 'top-right',
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      fetchCount();
    });
  };
  return (
    <div
      className={`group w-full h-auto flex justify-start items-center text-brand-light py-4 md:py-7 border-b border-border-one border-opacity-70 relative last:border-b-0`}
      title={item?.name}
    >
      <div className="relative flex rounded overflow-hidden shrink-0 cursor-pointer w-[90px] md:w-[100px] h-[90px] md:h-[100px]">
        <Image
          src={getImageSrc()}
          width={100}
          height={100}
          loading="eager"
          alt={'Product Image'}
          onError={() => setImageError(true)}
          className="object-cover bg-fill-thumbnail"
        />
        <button
          className="absolute top-0 flex items-center justify-center w-full h-full transition duration-200 ease-in-out bg-black ltr:left-0 rtl:right-0 bg-opacity-30 md:bg-opacity-0 md:group-hover:bg-opacity-30"
          onClick={() => DeleteCart(item)}
          type="button"
        >
          <IoIosCloseCircle className="relative text-2xl text-white transition duration-300 ease-in-out transform md:scale-0 md:opacity-0 md:group-hover:scale-100 md:group-hover:opacity-100" />
        </button>
      </div>

      <div className="flex items-start justify-between w-full overflow-hidden">
        <div className="ltr:pl-3 rtl:pr-3 md:ltr:pl-4 md:rtl:pr-4">
          <Link
            href={`${ROUTES.PRODUCT}/${item?.productId}`}
            className="block leading-5 transition-all text-brand-dark text-13px sm:text-sm lg:text-15px hover:text-brand"
          >
            {item?.variantSize ? `${item?.name}-${item?.variantSize}` : item?.name}
          </Link>
          <div className="text-13px sm:text-sm text-brand-muted mt-1.5 block mb-2">
            1 each X {selectedQuantity}
            <del className="text-sm md:text-15px ltr:pl-3 rtl:pr-3 text-brand-dark">
              A${item?.price}
            </del>
            <span className="inline-block rounded font-bold text-[5px] sm:text-xs bg-brand-tree bg-opacity-20 text-brand-tree uppercase px-2 py-1 ml-3">
              {item?.discountRate ?? 0}% {t('text-off')}
            </span>
          </div>
          <Counter
            value={selectedQuantity}
            onIncrement={() => UpdateCart(item)}
            onDecrement={() => removeFromCart(item)}
            variant="cart"
          />
        </div>

        <div className="flex font-semibold text-sm md:text-base text-brand-dark leading-5 shrink-0 min-w-[65px] md:min-w-[80px] justify-end">
          {totalPrice}
        </div>
      </div>
    </div>
  );
};

export default CartItem;
