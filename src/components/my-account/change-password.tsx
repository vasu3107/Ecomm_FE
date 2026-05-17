import PasswordInput from '@components/ui/form/password-input';
import Button from '@components/ui/button';
import Heading from '@components/ui/heading';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'next-i18next';
import { changePasswordApi } from '../../api/authApi';
import { ChangePasswordInputType } from '@framework/customer/use-change-password';
import { ResponseStatusEnum } from '@utils/enums';
import { toast } from 'react-toastify';
import useWindowSize from '@utils/use-window-size';
import { useState } from 'react';

const defaultValues = {
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
};

const ChangePassword: React.FC = () => {
  const { t } = useTranslation();
  const { width } = useWindowSize();
  const [isLoading,setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    watch,
    reset ,
  } = useForm<ChangePasswordInputType>({
    defaultValues,
  });
  function onSubmit(input: ChangePasswordInputType) {
    setLoading(true);
    const payload = {
      currentPassword: input.oldPassword,
      newPassword: input.newPassword,
      confirmPassword: input.confirmPassword
    }

    changePasswordApi(payload)
      .then((response) => {
        if (
          response?.statusCode &&
          ResponseStatusEnum.SUCCESS.includes(response?.statusCode)
        ) {
          reset(defaultValues);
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
        setLoading(false);
      });
  }

  const newPassword = watch('newPassword', '');
  const oldPassword = watch('oldPassword', '');
  return (
    <>
      <Heading variant="titleLarge">
        {t('common:text-account-details-password')}
      </Heading>
      <div className="w-full flex  h-full lg:w-10/12 2xl:w-9/12 flex-col mt-6 lg:mt-7">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full mx-auto flex flex-col justify-center "
        >
          <div className="flex flex-col space-y-5 lg:space-y-7">
            <PasswordInput
              label={t('forms:label-old-password')}
              placeholder={t('forms:placeholder-old-password')}
              error={errors.oldPassword?.message}
              {...register('oldPassword', {
                required: `${t('forms:password-old-required')}`,
              })}
            />
            <PasswordInput
              label={t('forms:label-new-password')}
              error={errors.newPassword?.message}
              placeholder={t('forms:placeholder-new-password')}
              {...register('newPassword', {
                required: `${t('forms:password-new-required')}`,
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]+$/,    
                  message: `${t('forms:password-complexity')}`,
                },
                validate: (value) =>
                  value !== oldPassword || `${t('forms:password-match')}`,
              })}
            />

            <PasswordInput
              label={t('forms:label-confirm-password')}
              placeholder={t('forms:placeholder-confirm-password')}
              error={errors.confirmPassword?.message}
              {...register('confirmPassword', {
                required: `${t('forms:confirm-password-required')}`,
                validate: (value) =>
                  value === newPassword || `${t('forms:password-mismatch')}`,
              })}
            />

            <div className="relative mt-3">
              <Button
                type="submit"
                loading={isLoading}
                disabled={isLoading || !isDirty}
                variant="formButton"
                className="w-full sm:w-auto"
              >
                {t('common:text-change-password')}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default ChangePassword;
