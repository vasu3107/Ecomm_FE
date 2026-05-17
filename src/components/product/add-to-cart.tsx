import Counter from '@components/ui/counter';
import { useCart } from '@contexts/cart/cart.context';
import { generateCartItem } from '@utils/generate-cart-item';
import PlusIcon from '@components/icons/plus-icon';
import useWindowSize from '@utils/use-window-size';
import { addCartApi, availableCartApi, updateCartApi } from '../../api/cartApi';
import { setCartToken, getCartToken } from '@utils/auth-check';
import { useState } from 'react';
import { ResponseStatusEnum } from '@utils/enums';
import { toast } from 'react-toastify';
import { useLoading } from '@components/checkout/checkout-context';
interface Props {
  data: any;
  variation?: any;
  disabled?: boolean;
}

const AddToCart = ({ data, variation, disabled }: Props) => {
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
  const [selectedQuantity, setSelectedQuantity] = useState(0);
  const { count, setCount } = useLoading();

  function findProductVariantId(product, productId) {
    if (product.id === productId) {
      return product?.productVariantId;
    } else {
      return null; 
    }
  }

  const fetchCount = (cartToken:any) => {
    var userToken = sessionStorage.getItem('token');
    let data;
    if (userToken) {
      data = {
        customer_id: parseInt(id)
      };
    } else {
      data = {
        cart_token: cartToken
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

  const AddCart = (items) => {
    const productVariantId = findProductVariantId(data, items?.id);

    const payload = {
      cart_token: loggedInToken ? token : getToken,
      product_id: items?.id,
      product_variant_id: productVariantId,
      quantity: selectedQuantity !== 1 ? selectedQuantity + 1 : 1,
    };

    addCartApi(payload)
      .then((response) => {
        if (
          response?.statusCode &&
          ResponseStatusEnum.SUCCESS.includes(response?.statusCode)
        ) {
          setCartToken(response?.data?.token);
          addItemToCart(item, 1);
          toast.success(response?.message, {
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
          if (!loggedInToken) {
            setCount(response?.data?.cartLineItemCount)
          }
            fetchCount(response?.data?.token);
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
      .finally(() => { });
  };

  const { width } = useWindowSize();
  const {
    addItemToCart,
    removeItemFromCart,
    isInStock,
    getItemFromCart,
    isInCart,
  } = useCart();
  const item = generateCartItem(data!, variation);

  const handleAddClick = (
    e: React.MouseEvent<HTMLButtonElement | MouseEvent>
  ) => {
    e.stopPropagation();

    AddCart(item);
  };

  const UpdateCart = (e, item) => {
    e.stopPropagation();
    const productVariantId = findProductVariantId(data, item?.id);
    const getQuantityfromRedux = getItemFromCart(item.id).quantity;
    const payload = {
      cart_token: loggedInToken ? token : getToken,
      product_id: item?.id,
      product_variant_id: productVariantId,
      quantity: getQuantityfromRedux + 1,
    };

    updateCartApi(payload).then((response) => {
      setSelectedQuantity((prev) => prev + 1);
      addItemToCart(item, 1);
        fetchCount();
      if (!loggedInToken) {
        setCount(response?.data?.cartLineItemCount)
      }
    });
  };

  const removeFromCart = (e, item) => {
    e.stopPropagation();
    const productVariantId = findProductVariantId(data, item?.id);
    const getQuantityfromRedux = getItemFromCart(item.id).quantity;

    const payload = {
      cart_token: loggedInToken ? token : getToken || '',
      product_id: item?.id,
      product_variant_id: productVariantId,
      quantity: getQuantityfromRedux - 1,
    };

    updateCartApi(payload)
      .then((response) => {
        if (
          response?.statusCode &&
          ResponseStatusEnum.SUCCESS.includes(response?.statusCode)
        ) {
          setCartToken(response?.data?.token);
          removeItemFromCart(item.id);
          toast.success(response?.message, {
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
            fetchCount();
          if (!loggedInToken) {
            setCount(response?.data?.cartLineItemCount)
          }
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
      .finally(() => { });
  };

  const outOfStock = isInCart(item?.id) && !isInStock(item.id);
  const iconSize = width! > 480 ? '19' : '17';
  return !isInCart(item?.id) ? (
    <button
      className="flex items-center justify-center w-8 h-8 text-4xl rounded-full bg-brand lg:w-10 lg:h-10 text-brand-light focus:outline-none"
      aria-label="Count Button"
      onClick={handleAddClick}
      disabled={disabled || outOfStock}
    >
      <PlusIcon width={iconSize} height={iconSize} opacity="1" />
    </button>
  ) : (
    <Counter
      value={getItemFromCart(item.id).quantity}
      onIncrement={(e) => UpdateCart(e, item)}
      onDecrement={(e) => removeFromCart(e, item)}
      className="w-full"
    />
  );
};

export default AddToCart;
