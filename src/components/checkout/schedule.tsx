import { useEffect, useState } from 'react';
import { RadioGroup } from '@headlessui/react';
import cn from 'classnames';
import Layout from '@components/layout/layout';
import { useTranslation } from 'next-i18next';
import Heading from '@components/ui/heading';
import { Controller, useForm } from 'react-hook-form';
import Input from '@components/ui/form/input';
import Select from 'react-select';
import { viewShippingChargeApi } from '../../api/checkoutApi';
import { listOfCityApi, listOfCountryApi, listOfStateApi } from 'src/api/commanApi';
const deliveryDateSchedule = ['Collect from Shop', 'Home Delivery'];
import { useLoading } from './checkout-context';
export default function Schedule({
  prevData,
  onDataDeliveryMethod,
  shippingCharge,
}) {
  const { t } = useTranslation('common');
  let { formData, setFormData } = useLoading();

  const [dateSchedule, setDateSchedule] = useState(deliveryDateSchedule[0]);
  if (typeof window !== 'undefined') {
    sessionStorage.setItem("data_schedule", dateSchedule);
  }

  interface ContactFormValues {
    address_line_1: string;
    address_line_2: string;
    zip_code: string;
    country_name: string;
    province_name: string;
    city_name: string;
    title: string;
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
    control
  } = useForm<ContactFormValues>({
    defaultValues: {},
  });

  function onSubmit(values: ContactFormValues, e: any) {
    onDataDeliveryMethod(values);
    const finalFormData = { ...values, ...formData };
  }

  if (typeof window !== 'undefined') {
    sessionStorage.setItem('shipping-address', JSON.stringify(formData));
  }

  interface SelectedOption {
    label: string;
    value: string;
  }

  const [deliveryType, setDeliveryType] = useState(true);
  const { contextDeliveryType, setContextDeliveryType } = useLoading();
  const [isShippingCharge, setIsShippingCharge] = useState('0');
  console.log(isShippingCharge,"shipp");
  
  const [selectedCity, setSelectedCity] = useState<SelectedOption | undefined>(
    undefined
  );
  const [selectedState, setSelectedState] = useState<
    SelectedOption | undefined
  >(undefined);
  const [selectedStateoption, setSelectedStateOption] = useState<
    SelectedOption | undefined
  >({ value: '6', label: 'Australia' });
  const [selectedCityOption, setSelectedCityOption] = useState({});
  const [countries, setcountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const checkdeliveryType = (item: any) => {
    setDeliveryType(item);
    setContextDeliveryType(item);
  };

  const updateFormData = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const CalculateShippingCharge = () => {
    const payload = {};
    viewShippingChargeApi(payload).then((response) => {
      setIsShippingCharge(response.data[0].shipping_charge)
    });
  };

  useEffect(() => {
    CalculateShippingCharge();
  }, []);

  useEffect(() => {
    if (deliveryType) {
      onDataDeliveryMethod(prevData);
    }
  }, [deliveryType]);

  useEffect(() => {
    if (dateSchedule == 'Home Delivery') {
      shippingCharge('$10');
    } else {
      shippingCharge('$0');
    }
  }, [dateSchedule]);

  interface SelectedOptions {
    value: string | null;
    label: string;
    disabled?: boolean;
  }

  const titleOptions: SelectedOptions[] = [
    { value: '', label: 'Select', disabled: true },
    { value: 'Home', label: 'Home' },
    { value: 'Company', label: 'Company' },
  ];

  const [selectedTitleOption, setSelectedTitleOption] = useState<
    SelectedOption | undefined
  >(undefined);


  useEffect(() => {
    ListOfCountry();
  }, []);

  const ListOfCountry = () => {
    const payload = {};
    listOfCountryApi(payload).then((response) => {
      const transformedData = response?.data?.map((item: any) => ({
        value: item.id,
        label: item.country_name,
      }));
      setcountries(transformedData);
    });
  };
  const ListOfState = (payload: any) => {
    listOfStateApi(payload).then((response) => {
      const transformedData = response?.data?.map((item: any) => ({
        value: item.id,
        label: item.province_name,
      }));
      setStates(transformedData);
    });
  };
  useEffect(() => {
    const payload = {
      condition: {
        country_id: selectedStateoption?.value,
      },
    };
    ListOfState(payload);
  }, [selectedStateoption]);

  useEffect(() => {
    const payload = {
      condition: {
        province_id: selectedCityOption,
      },
    };
    ListOfCity(payload);
  }, [selectedCityOption]);

  const ListOfCity = (payload: any) => {
    listOfCityApi(payload).then((response) => {
      const transformedData = response?.data?.map((item: any) => ({
        value: item.id,
        label: item.city_name,
      }));
      setCities(transformedData);
    });
  };


  return (
    <div className="w-full">
      <div className="w-full mx-auto">
        <RadioGroup value={dateSchedule} onChange={setDateSchedule}>
          <RadioGroup.Label className="sr-only">
            {t('text-delivery-options')}
          </RadioGroup.Label>
          <div className="flex flex-wrap justify-between grid-cols-2 gap-4 lg:grid sm:grid-cols-3 lg:grid-cols-2">
            {deliveryDateSchedule.map((item) => (
              <RadioGroup.Option
                key={item}
                value={item}
                className={({ checked }) =>
                  cn(
                    'cursor-pointer focus:outline-none  py-3 rounded-md',
                    checked ? 'bg-brand ' : 'bg-gray-100'
                  )
                }
              >
                {({ checked }) => (

                  <div className=" flex justify-center">
                    <RadioGroup.Label
                      as="p"
                      className={() =>
                        cn(
                          'text-sm  ltr:ml-2 rtl:mr-2 gap-5 ',
                          checked ? 'text-brand-light ' : 'text-black'
                        )
                      }
                    >
                      {item == 'Collect from Shop'
                        ? item
                        : `${item} (Shipping Charge : A$${isShippingCharge} )`}
                    </RadioGroup.Label>
                  </div>
                )}
              </RadioGroup.Option>
            ))}
          </div>
        </RadioGroup>
      </div>

      {dateSchedule === 'Home Delivery' && (

        <div className="mt-5">
          <div className="mb-6">
            <input
              id="default-contact-number"
              type="checkbox"
              className="w-5 h-5 transition duration-500 ease-in-out border border-gray-300 rounded cursor-pointer form-checkbox focus:ring-offset-0 hover:border-heading focus:outline-none focus:ring-0 focus-visible:outline-none focus:checked:bg-brand hover:checked:bg-brand checked:bg-brand"
              checked={deliveryType}
              onChange={(event) => {
                checkdeliveryType(event?.target?.checked);
              }}
            />
            <label
              htmlFor="default-contact-number"
              className="text-sm align-middle cursor-pointer ltr:ml-3 rtl:mr-3 text-brand-muted"
            >
              {t('forms:label-same-as')}
            </label>
          </div>
          {!deliveryType && (
            <>
              {' '}
              <Heading variant="title" className="mb-8 -mt-1.5">
                {t('common:text-add-shipping-address')}
              </Heading>
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="grid grid-cols-2 mb-6 gap-7">
                  <div className="block">
                    <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
                      Address Title
                    </label>
                    <Select
                      className="h-12"
                      options={titleOptions}
                      value={selectedTitleOption}
                      onChange={(selectedOption) => {
                        setSelectedTitleOption(selectedOption);
                        updateFormData('title', selectedOption?.value);
                      }}
                      placeholder="Select"
                    />
                  </div>
                  <Input
                    label="Address Line 1"
                    {...register('address_line_1', {
                      required: 'forms:address-required',
                    })}
                    error={errors.address_line_1?.message}
                    className="text-brand-dark"
                    variant="solid"
                    placeholder="Enter Address Line 1"
                    onChange={(e) => updateFormData('address_line_1', e.target.value)}
                  />

                  <Input
                    label="Address Line 2"
                    {...register('address_line_2', {})}
                    className="text-brand-dark"
                    variant="solid"
                    placeholder="Enter Address Line 2"
                    onChange={(e) => updateFormData('address_line_2', e.target.value)}
                  />

                  <Input
                    label="Suburb"
                    {...register('city_name', {})}
                    className="text-brand-dark"
                    variant="solid"
                    placeholder="Enter Suburb"
                    onChange={(e) => updateFormData('city_name', e.target.value)}
                  />

                  <div className="block">
                    <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
                      State
                    </label>
                    <Controller
                      name="province_name"
                      control={control}
                      rules={{ required: 'Please select a state' }}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={states}
                          value={selectedState}
                          onChange={(selectedOption) => {
                            setSelectedCityOption(selectedOption?.value);
                            setSelectedCity(null);
                            setSelectedState(selectedOption);
                            field.onChange(selectedOption);
                            updateFormData('province_name', selectedOption?.value);
                          }}
                        />
                      )}
                    />
                    {errors.province_name && (
                      <span className="my-2 text-13px text-brand-danger text-opacity-70">
                        {errors.province_name.message}
                      </span>
                    )}
                  </div>

                  <Input
                    label="Postal code"
                    {...register('zip_code', {
                      required: 'forms:postalcode-required',
                      minLength: {
                        value: 4,
                        message: 'forms:zipcode-min-length',
                      },
                      maxLength: {
                        value: 4,
                        message: 'forms:zipcode-min-length',
                      },
                    })}
                    type="text"
                    maxLength={4}
                    error={errors.zip_code?.message}
                    className="text-brand-dark"
                    variant="solid"
                    onKeyPress={(e) => {
                      if (e.key === '-' || e.key === '+' || e.key >= 'a' && e.key <= 'z' || e.key >= 'A' && e.key <= 'Z') {
                        e.preventDefault();
                      }
                    }}
                    placeholder="Enter Postal code"
                    onChange={(e) => updateFormData('zip_code', e.target.value)}
                  />

                  <div className="block">
                    <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
                      Country
                    </label>
                    <Controller
                      name="country_name"
                      control={control}
                      rules={{ required: 'Please select a country' }}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={countries || []}
                          value={selectedStateoption}
                          onChange={(selectedOption) => {
                            setSelectedStateOption(selectedOption);
                            field.onChange(selectedOption);
                            updateFormData('country_name', selectedOption?.value);
                          }}
                          isDisabled
                        />
                      )}
                    />
                    {errors.country_name && (
                      <span className="my-2 text-13px text-brand-danger text-opacity-70">
                        {errors.country_name.message}
                      </span>
                    )}
                  </div>

                </div>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
}

Schedule.Layout = Layout;
