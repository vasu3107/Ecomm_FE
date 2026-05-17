import Input from '@components/ui/form/input';
import Button from '@components/ui/button';
import Heading from '@components/ui/heading';
import { useForm, Controller } from 'react-hook-form';
import {
  ProfileUserType,
} from '@framework/customer/use-update-customer';
import { useTranslation } from 'next-i18next';
import { RadioButton } from '@components/ui/form/radiobutton';
import { editProfileApi, viewProfileApi } from '../../api/authApi';
import { FC, useEffect, useState } from 'react';
import { ResponseStatusEnum } from '@utils/enums';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import useWindowSize from '@utils/use-window-size';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import ComponentLoader from '@components/ui/loaders/component-loader';

const defaultValues = {};

const AccountDetails: FC = () => {
  const { t } = useTranslation();
  const [profileData, setProfileData] = useState(null);
  const [gender, setGender] = useState(profileData?.gender || '');
  const [dateOfBirth, setDateOfBirth] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setValue,
    trigger,
  } = useForm<ProfileUserType>({
    defaultValues: profileData || defaultValues,
  });
  const { width } = useWindowSize();

  function onSubmit(input: ProfileUserType) {
    EditProfile(input);
  }

  const handleGenderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setGender(event.target.value);
  };

  const EditProfile = (data: any) => {
    setIsLoading(true);
    const payload = {
      name: data?.fullName,
      contact_no: data?.contactno,
      gender: gender,
      date_of_birth: dateOfBirth,
    };

    editProfileApi(payload)
      .then((response) => {
        toast.success(response?.message, {
          position: width! > 768 ? 'bottom-right' : 'top-right',
          autoClose: 1500,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      })
      .catch((err) => { })
      .finally(() => {
        ViewProfile();
        setIsLoading(false);
      });
  };

  const ViewProfile = () => {
    setIsLoading(true);
    viewProfileApi()
      .then((response) => {
        if (
          response?.statusCode &&
          ResponseStatusEnum.SUCCESS.includes(response?.statusCode)
        ) {
          setProfileData(response?.data);

          setValue('fullName', response?.data.fullname);
          setValue('email', response?.data.email);
          setValue('contactno', response?.data.contact_no);
          setValue('dateOfBirth', response?.data.date_of_birth);

          setDateOfBirth(response?.data.date_of_birth);
          setGender(response?.data.gender);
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

  useEffect(() => {
    ViewProfile();
  }, []);

  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() - 18);

  return (
    <div className="flex flex-col w-full">
      {isLoading && <ComponentLoader />}
      <Heading variant="titleLarge" className="mb-5 md:mb-6 lg:mb-7 lg:-mt-1">
        {t('common:text-account-details-personal')}
      </Heading>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col justify-center w-full mx-auto"
        noValidate
      >
        <div className="border-b border-border-base pb-7 md:pb-8 lg:pb-10">
          <div className="flex flex-col space-y-4 sm:space-y-5">
            <div className="flex flex-col sm:flex-row -mx-1.5 md:-mx-2.5 space-y-4 sm:space-y-0">
              <Input
                label={t('forms:label-full-name')}
                {...register('fullName', {
                  required: 'forms:full-name-required',
                })}
                variant="solid"
                placeholder={t('forms:placeholder-name')}
                className="w-full sm:w-1/2 px-1.5 md:px-2.5"
                error={errors.fullName?.message}
              />
              <Input
                type="email"
                label={t('forms:label-email')}
                {...register('email', {})}
                variant="solid"
                placeholder={t('forms:placeholder-email')}
                className="w-full sm:w-1/2 px-1.5 md:px-2.5"
                disabled
              />
            </div>
            <div className="flex flex-col sm:flex-row -mx-1.5 md:-mx-2.5 space-y-4 sm:space-y-0">
              <Input
                type="text"
                label={t('forms:label-phone')}
                placeholder={t('forms:placeholder-phone')}
                {...register('contactno', {
                  required: 'forms:phone-required',
                })}
                variant="solid"
                className="w-full sm:w-1/2 px-1.5 md:px-2.5"
                error={errors.contactno?.message}
                maxLength={10}
                onKeyPress={(e) => {
                  if (e.key === '-' || e.key === '+' || e.key >= 'a' && e.key <= 'z' || e.key >= 'A' && e.key <= 'Z') {
                    e.preventDefault();
                  }
                }}
                pattern="[0-9]*"
              />

              <div className="w-full sm:w-1/2 px-1.5 md:px-2.5">
                <label
                  className={` block font-normal text-sm leading-none mb-3 cursor-pointer text-brand-dark text-opacity-70
            `}
                >
                  Date of Birth
                </label>

                <Controller
                  name="dateOfBirth"
                  control={control}
                  defaultValue={dateOfBirth || ''}
                  rules={{ required: 'Date of Birth is required' }}
                  render={({ field }) => (
                    <Flatpickr
                      className="w-full sm:w-full h-12 border-border-two border rounded focus:border-1 focus:outline-none focus:border-brand md:h-12 text-13px font-body"
                      {...field}
                      options={{
                        dateFormat: 'Y-m-d',
                        maxDate: maxDate,
                      }}
                      placeholder={t('forms:placeholder-dob')}
                      onChange={(selectedDates) => {
                        const selectedDate = selectedDates[0];
                        if (selectedDate) {
                          const year = selectedDate.getFullYear();
                          const month = (selectedDate.getMonth() + 1).toString().padStart(2, '0');
                          const day = selectedDate.getDate().toString().padStart(2, '0');
                          const formattedDate = `${year}-${month}-${day}`;
                          setDateOfBirth(formattedDate);
                          setValue('dateOfBirth', formattedDate);
                        } else {
                          setDateOfBirth('');
                          setValue('dateOfBirth', '');
                        }
                      }}
                    />

                  )}
                />
                {errors.dateOfBirth && (
                  <span className="my-2 text-13px text-brand-danger text-opacity-70">{errors.dateOfBirth.message}</span>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:-mx-3.5 ">
              <label
                className={`pl-4 block font-normal text-sm leading-none cursor-pointer 
              text-brand-dark text-opacity-70
            `}
              >
                Gender
              </label>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <RadioButton
                label="Male"
                value="Male"
                {...register('gender', { required: 'Gender is required' })}
                onChange={handleGenderChange}
                checked={gender === 'Male'}

              />
              <RadioButton
                label="Female"
                value="Female"
                {...register('gender', { required: 'Gender is required' })}
                onChange={handleGenderChange}
                checked={gender === 'Female'}
              />
            </div>
          </div>
          {errors.gender && (
            <p className="my-2 text-13px text-brand-danger text-opacity-70">
              {errors.gender.message}
            </p>
          )}
        </div>
        <div className="relative flex pb-2 mt-5 sm:ltr:ml-auto sm:rtl:mr-auto lg:pb-0">
          <Button
            type="submit"
            loading={isLoading}
            disabled={isLoading}
            variant="formButton"
            className="w-full sm:w-auto"
          >
            {t('common:button-save-changes')}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AccountDetails;
