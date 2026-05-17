import { useCart } from '@contexts/cart/cart.context';
import { useUI } from '@contexts/ui.context';
import { ROUTES } from '@utils/routes';
import Router from 'next/router';
import { useMutation } from 'react-query';
import { useLoading } from '@components/checkout/checkout-context';

export interface LoginInputType {
  email: string;
  password: string;
  remember_me: boolean;
}
async function logout() {
  return {
    ok: true,
    message: 'Logout Successful!',
  };
}
export const useLogoutMutation = () => {
  const { unauthorize } = useUI();
  const { resetCart } = useCart();
  const { setCount, setUserId } = useLoading();
  return useMutation(() => logout(), {
    onSuccess: (_data) => {
      resetCart();
      sessionStorage.clear()
      localStorage.clear()
      setCount(0)
      setUserId(0)
      unauthorize();
      Router.push(ROUTES.HOME);
    },
    onError: (data) => {
      resetCart();
    },
  });
};
