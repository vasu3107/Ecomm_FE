import { useState } from 'react';
import Input from '@components/ui/form/input';
import PasswordInput from '@components/ui/form/password-input';
import Button from '@components/ui/button';
import { useForm } from 'react-hook-form';
import Logo from '@components/ui/logo';
import { SignUpInputType } from '@framework/auth/use-signup';
import { useTranslation } from 'next-i18next';
import Image from '@components/ui/image';
import { useModalAction } from '@components/common/modal/modal.context';
import CloseButton from '@components/ui/close-button';
import cn from 'classnames';
import { registrationApi } from 'src/api/authApi';
import { ResponseStatusEnum } from '@utils/enums';
import { toast } from 'react-toastify';
import useWindowSize from '@utils/use-window-size';

interface SignUpFormProps {
  isPopup?: boolean;
  className?: string;
}

const SignUpForm: React.FC<SignUpFormProps> = ({
  isPopup = true,
  className,
}) => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const { closeModal, openModal } = useModalAction();
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    watch
  } = useForm<SignUpInputType>();
  const { width } = useWindowSize();

  function handleSignIn() {
    return openModal('LOGIN_VIEW');
  }

  function onSubmit({ name, email, password, confirmPassword }: SignUpInputType) {
    setIsLoading(true);

    const payload = {
      name: name,
      email: email,
      password: password,
      confirmPassword: confirmPassword,
      role: "Customer"
    }

    registrationApi(payload)
      .then((response) => {
        if (response?.statusCode && ResponseStatusEnum.SUCCESS.includes(response?.statusCode)) {
          handleSignIn();
          toast.success(response?.message, {
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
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
        setIsLoading(false);
      });
  }

  const password = watch('password', '');

  return (
    <div
      className={cn(
        'flex bg-brand-light mx-auto rounded-lg md:w-[720px] lg:w-[920px] xl:w-[1000px] 2xl:w-[1200px]',
        className
      )}
    >
      {isPopup === true && <CloseButton onClick={closeModal} />}
      <div className="flex w-full mx-auto overflow-hidden rounded-lg bg-brand-light">
        <div className="md:w-1/2 lg:w-[55%] xl:w-[60%] registration hidden md:block relative">
          <Image
            src="/assets/images/loginBanner.jpg"
            alt="sign up"
            layout="fill"
          />
        </div>
        <div className="w-full md:w-1/2 lg:w-[45%] xl:w-[40%] py-6 sm:py-10 px-4 sm:px-8 md:px-6 lg:px-8 xl:px-12 rounded-md shadow-dropDown flex flex-col justify-center">
          <div className="text-center mb-6 pt-2.5">
            <div onClick={closeModal}>
              <Logo />
            </div>
            <h4 className="text-xl font-semibold text-brand-dark sm:text-2xl sm:pt-3 ">
              {t('common:text-sign-up-for-free')}
            </h4>
            <div className="mt-3 mb-1 text-sm text-center sm:text-base text-body">
              {t('common:text-already-registered')}
              <button
                type="button"
                className="text-sm font-semibold ltr:ml-1 rtl:mr-1 sm:text-base text-brand hover:no-underline focus:outline-none"
                onClick={handleSignIn}
              >
                {t('common:text-sign-in-now')}
              </button>
            </div>
          </div>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col justify-center"
            noValidate
          >
            <div className="flex flex-col space-y-4">
              <Input
                label={t('forms:label-full-name')}
                placeholder={t('forms:placeholder-name')}
                type="text"
                variant="solid"
                {...register('name', {
                  required: `${t('forms:name-required')}`,
                })}
                error={errors.name?.message}
              />
              <Input
                label={t('forms:label-email')}
                type="email"
                placeholder={t('forms:placeholder-email')}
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
                  minLength: {
                    value: 8,
                    message: t('forms:password-min-length'), // Assuming you have this translation key
                  },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]+$/,
                    message: t('forms:password-complexity'),
                  }
                })}
              />

              <PasswordInput
                label={t('forms:label-confirm-password')}
                placeholder={t('forms:placeholder-confirm-password')}
                error={errors.confirmPassword?.message}
                {...register('confirmPassword', {
                  required: `${t('forms:password-mismatch')}`,
                  validate: (value) =>
                    value === password || `${t('forms:password-mismatch')}`,
                })}
              />

              <div className="relative">
                <Button
                  type="submit"
                  loading={isLoading}
                  disabled={!isDirty || isLoading}
                  className="w-full mt-2 tracking-normal h-11 md:h-12 font-15px md:font-15px"
                  variant="formButton"
                >
                  {t('common:text-register')}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUpForm;
