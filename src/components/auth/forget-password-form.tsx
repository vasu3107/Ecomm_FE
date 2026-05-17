import Button from '@components/ui/button';
import Input from '@components/ui/form/input';
import Logo from '@components/ui/logo';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'next-i18next';
import { useModalAction } from '@components/common/modal/modal.context';
import CloseButton from '@components/ui/close-button';
import { forgetPasswordApi, sendOtpApi, verifyOtpApi } from 'src/api/authApi';
import { ResponseStatusEnum } from '@utils/enums';
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';
import useWindowSize from '@utils/use-window-size';
import { useState } from 'react';
import PasswordInput from '@components/ui/form/password-input';

type FormValues = {
  email: string;
  otp: string;
  password: string;
  confirmPassword: string;
};

const defaultValues = {
  email: '',
  otp: '',
  password: '',
  confirmPassword: '',
};

const ForgetPasswordForm = () => {
  const { t } = useTranslation();
  const { closeModal, openModal } = useModalAction();
  const [isVerifyOTP, setIsVerifyOTP] = useState(false);
  const [isConfirmPassword, setIsConfirmPassword] = useState(false);
  const [isLoading,setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors,isDirty },
    watch,
  } = useForm<FormValues>({
    defaultValues,
  });
  const router = useRouter();
  const { width } = useWindowSize();

  function handleSignIn() {
    return openModal('LOGIN_VIEW');
  }

  const SendOTP = (values:FormValues) => {
    const payload = {
      email: values.email,
    };

    sendOtpApi(payload)
      .then((response) => {
        if (
          response?.statusCode &&
          ResponseStatusEnum.SUCCESS.includes(response?.statusCode)
        ) {
          setIsVerifyOTP(values.email ? true : false);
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
  };

  const VerifyOTP = (values:FormValues) => {
    const payload = {
      email: values.email,
      otp: parseInt(values.otp),
    };
    verifyOtpApi(payload)
      .then((response) => {
        if (
          response?.statusCode &&
          ResponseStatusEnum.SUCCESS.includes(response?.statusCode)
        ) {
          setIsConfirmPassword(values.otp ? true : false);
          setIsVerifyOTP(false);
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
  };

  const ForgetPassword = (values:FormValues) => {
    const payload = {
      email: values.email,
      newPassword: values.password,
      confirmPassword: values.confirmPassword,
    };

    forgetPasswordApi(payload)
      .then((response) => {
        if (
          response?.statusCode &&
          ResponseStatusEnum.SUCCESS.includes(response?.statusCode)
        ) {
          toast.success(response?.message, {
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
          handleSignIn();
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
  };

  const onSubmit = (values: FormValues) => {
    setIsLoading(true);
    if (values.email != '' && values.otp == '') {
      SendOTP(values);
    } else if (values.email && values.otp != '' && values.password == '') {
      VerifyOTP(values);
    } else if (values.password && values.confirmPassword != '') {
      ForgetPassword(values);
    }
  };

  const password = watch('password', '');
  const btnText = isVerifyOTP?isConfirmPassword?t('common:text-reset-password'):t('common:text-verify-otp'):t('common:text-verify-email')
  return (
    <div className="w-full px-5 py-6 mx-auto rounded-lg sm:p-8 bg-brand-light sm:w-96 md:w-450px">
      <CloseButton onClick={closeModal} />
      <div className="text-center mb-9 pt-2.5">
        <div onClick={closeModal}>
          <Logo />
        </div>
        <p className="mt-3 mb-8 text-sm md:text-base text-body sm:mt-4 sm:mb-10">
          {t('common:forgot-password-helper')}
        </p>
      </div>
      <form
        onSubmit={handleSubmit((data) => onSubmit(data))}
        className="flex flex-col justify-center"
        noValidate
      >
        <Input
          label={t('forms:label-email')}
          type="email"
          variant="solid"
          placeholder={t('forms:placeholder-email')}
          disabled={isVerifyOTP || isConfirmPassword}
          className="mb-4"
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

        {isVerifyOTP && (
          <Input
            label={t('forms:label-verify-otp')}
            type="text"
            variant="solid"
            placeholder={t('forms:placeholder-otp')}
            className="mb-4"
            {...register('otp', {
              required: `${t('forms:otp-required')}`,
            })}
            error={errors.otp?.message}
          />
        )}

        {isConfirmPassword && (
          <>
            <div className="flex flex-col space-y-4">
              <PasswordInput
                label={t('forms:label-password')}
                placeholder={t('forms:placeholder-password')}
                error={errors.password?.message}
                {...register('password', {
                  required: `${t('forms:password-required')}`,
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
            </div>
          </>
        )}

        <Button
          type="submit"
          variant="formButton"
          loading={isLoading}
          disabled={!isDirty || isLoading}
          className="w-full mt-4 h-11 md:h-12"
        >
          {btnText}
        </Button>
      </form>
      <div className="relative flex flex-col items-center justify-center mt-8 mb-6 text-sm text-heading sm:mt-10 sm:mb-7">
        <hr className="w-full border-gray-300" />
        <span className="absolute -top-2.5 px-2 bg-brand-light">
          {t('common:text-or')}
        </span>
      </div>
      <div className="text-sm text-center sm:text-15px text-brand-muted">
        {t('common:text-back-to')}{' '}
        <button
          type="button"
          className="font-medium underline text-brand-dark hover:no-underline focus:outline-none"
          onClick={handleSignIn}
        >
          {t('common:text-sign-in')}
        </button>
      </div>
    </div>
  );
};

export default ForgetPasswordForm;
