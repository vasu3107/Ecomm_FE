import { useState } from 'react';
import Input from '@components/ui/form/input';
import PasswordInput from '@components/ui/form/password-input';
import Button from '@components/ui/button';
import { useForm } from 'react-hook-form';
import { LoginInputType } from '@framework/auth/use-login';
import Logo from '@components/ui/logo';
import { useTranslation } from 'next-i18next';
import Image from '@components/ui/image';
import { useModalAction } from '@components/common/modal/modal.context';
import CloseButton from '@components/ui/close-button';
import cn from 'classnames';
import { loginApi } from 'src/api/authApi';
import { mergeCartApi, availableCartApi } from 'src/api/cartApi';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import useWindowSize from '@utils/use-window-size';
import { ResponseStatusEnum } from '../../utils/enums';
import { jwtDecode } from 'jwt-decode';
import { setId, setName, setRole, setToken, getCartToken, setCartToken } from '@utils/auth-check';
import { useLoading } from '@components/checkout/checkout-context';

interface LoginFormProps {
  isPopup?: boolean;
  className?: string;
}

const LoginForm: React.FC<LoginFormProps> = ({ isPopup = true, className }) => {
  const { t } = useTranslation();
  const { closeModal, openModal } = useModalAction();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { width } = useWindowSize();
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<LoginInputType>();
  const cartToken = getCartToken();
  const { count, setCount } = useLoading();
  const { userId, setUserId } = useLoading();

  function onSubmit({ email, password }: LoginInputType) {
    setIsLoading(true);
    const payload = {
      email: email,
      password: password,
    };

    interface DecodeToken {
      id: number,
      role: string,
      name: string
    }

    loginApi(payload)
      .then((response) => {
        if (response?.statusCode && ResponseStatusEnum.SUCCESS.includes(response?.statusCode)) {
          setToken(response.data.token);
          const { id, role, name } = jwtDecode<DecodeToken>(response.data?.token);
          setUserId(id)
          setRole(role)
          setName(name);
          setId(id.toString())
          toast.success(response?.message, {
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
          let data = {
            guest_token: cartToken,
            customer_id: id
          }
          if (cartToken) {
            mergeCartApi(data)
              .then((resp) => {
                if (resp.statusCode === 200) {
                  let availableCartData = {
                    customer_id: id
                  }
                  availableCartApi(availableCartData)
                    .then((resp) => {
                      setCartToken(resp.data.cartToken)
                      setCount(resp.data.totalQuantity);
                    })
                    .catch((err) => {
                      toast.error(err)
                    })
                }
              })
          } else if (!cartToken) {
            let availableCartData = {
              customer_id: id
            }
            availableCartApi(availableCartData)
              .then((resp) => {
                setCartToken(resp.data.cartToken)
                setCount(resp.data.totalQuantity);
              })
              .catch((err) => {
                toast.error(err)
              })
          }
          router.push(router.pathname);
          closeModal();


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
        setIsLoading(false)
      });
  }

  function handleSignUp() {
    return openModal('SIGN_UP_VIEW');
  }

  function handleForgetPassword() {
    return openModal('FORGET_PASSWORD');
  }

  return (
    <div
      className={cn(
        'w-full md:w-[720px] lg:w-[920px] xl:w-[1000px] 2xl:w-[1200px] relative',
        className
      )}
    >
      {isPopup === true && <CloseButton onClick={closeModal} />}

      <div className="flex mx-auto overflow-hidden rounded-lg bg-brand-light">
        <div className="md:w-1/2 lg:w-[55%] xl:w-[60%] registration hidden md:block relative">
          <Image
            src="/assets/images/loginBanner.jpg"
            alt="signin Image"
            layout="fill"
          />
        </div>
        <div className="w-full md:w-1/2 lg:w-[45%] xl:w-[40%] py-6 sm:py-10 px-4 sm:px-8 md:px-6 lg:px-8 xl:px-12 rounded-md flex flex-col justify-center">
          <div className="mb-6 text-center">
            <div onClick={closeModal}>
              <Logo />
            </div>
            <h4 className="text-xl font-semibold text-brand-dark sm:text-2xl sm:pt-3 ">
              {t('common:text-welcome-back')}
            </h4>
            <div className="mt-3 mb-1 text-sm text-center sm:text-15px text-body">
              {t('common:text-don’t-have-account')}
              <button
                type="button"
                className="text-sm font-semibold text-brand sm:text-15px ltr:ml-1 rtl:mr-1 hover:no-underline focus:outline-none"
                onClick={handleSignUp}
              >
                {t('common:text-create-account')}
              </button>
            </div>
          </div>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col justify-center"
            noValidate
          >
            <div className="flex flex-col space-y-3.5">
              <Input
                label={t('forms:label-email')}
                placeholder={t('forms:placeholder-email')}
                type="email"
                variant="solid"
                {...register('email', {
                  required: `${t('forms:email-required')}`,
                  pattern: {
                    value:
                      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                    message: t('forms:email-error'),
                  },
                })}
                error={errors.email?.message}
              />
              <PasswordInput
                label={t('forms:label-password')}
                placeholder={t('forms:placeholder-password')}
                error={errors.password?.message}
                {...register('password', {
                  required: `${t('forms:password-required')}`,
                })}
              />
              <div className="flex items-center justify-center">
                <div className="flex ltr:ml-auto rtl:mr-auto mt-[3px]">
                  <button
                    type="button"
                    onClick={handleForgetPassword}
                    className="text-sm ltr:text-right rtl:text-left text-heading ltr:pl-3 lg:rtl:pr-3 hover:no-underline hover:text-brand-dark focus:outline-none focus:text-brand-dark"
                  >
                    {t('common:text-forgot-password')}
                  </button>
                </div>
              </div>
              <div className="relative">
                <Button
                  type="submit"
                  loading={isLoading}
                  disabled={!isDirty || isLoading}
                  className="w-full mt-2 tracking-normal h-11 md:h-12 font-15px md:font-15px"
                  variant="formButton"
                >
                  {t('common:text-sign-in')}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
