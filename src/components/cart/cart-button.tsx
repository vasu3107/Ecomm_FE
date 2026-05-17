import CartIcon from '@components/icons/cart-icon';
import { useCart } from '@contexts/cart/cart.context';
import { useUI } from '@contexts/ui.context';
import { useTranslation } from 'next-i18next';
import cn from 'classnames';
import { useEffect } from 'react';
import { availableCartApi } from '../../api/cartApi';
import { toast } from 'react-toastify';
import { useLoading } from '@components/checkout/checkout-context';

type CartButtonProps = {
  className?: string;
  iconClassName?: string;
  hideLabel?: boolean;
  isShowing?: boolean;
  cartCount?: number
};

if (typeof window !== 'undefined') {
  var token = sessionStorage.getItem('CartToken');
}

if (typeof window !== 'undefined') {
  var id = sessionStorage.getItem('id');
}

const CartButton: React.FC<CartButtonProps> = ({
  className,
  iconClassName = 'text-brand-dark text-opacity-40',
  hideLabel,
  isShowing,
  cartCount
}) => {
  const { t } = useTranslation('common');
  const { openDrawer, setDrawerView } = useUI();
  const { count, setCount } = useLoading();

  function handleCartOpen() {
    setDrawerView('CART_SIDEBAR');
    isShowing;
    return openDrawer();
  }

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

  useEffect(() => {
    fetchCount();
  }, [])

  return (
    <button
      className={cn(
        'flex items-center justify-center shrink-0 h-auto focus:outline-none transform',
        className
      )}
      onClick={handleCartOpen}
      aria-label="cart-button"
    >
      <div className="relative flex items-center">
        <CartIcon className={cn(iconClassName)} />
        <span className="min-w-[20px] min-h-[20px] p-0.5 rounded-[20px] flex items-center justify-center bg-brand text-brand-light absolute -top-2.5 ltr:left-2.5 rtl:right-2.5 text-10px font-bold">
          {count}
        </span>
      </div>
      {!hideLabel && (
        <span className="text-sm font-normal lg:text-15px text-brand-dark ltr:ml-2 rtl:mr-2">
          {t('text-cart')}
        </span>
      )}
    </button>
  );
};

export default CartButton;
