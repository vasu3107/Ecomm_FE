import Input from '@components/ui/form/input';
import Button from '@components/ui/button';
import { Controller, useForm } from 'react-hook-form';
import { useModalState } from '@components/common/modal/modal.context';
import { useModalAction } from '@components/common/modal/modal.context';
import CloseButton from '@components/ui/close-button';
import Heading from '@components/ui/heading';
import { useTranslation } from 'next-i18next';
import Select from 'react-select';
import { useEffect, useState } from 'react';
import {
  listOfCountryApi,
  listOfStateApi,
  listOfCityApi,
} from '../../../api/commanApi';
import { addAddressApi, editAddressApi } from 'src/api/addressApi';
import { ResponseStatusEnum } from '@utils/enums';
import { toast } from 'react-toastify';
import useWindowSize from '@utils/use-window-size';
import { useRouter } from 'next/router';
interface ContactFormValues {
  address_title: string;
  address_line_1: string;
  address_line_2: string;
  zip_code: string;
  country_name: string;
  example: string;
}

const AddAddressForm: React.FC = () => {
  const { t } = useTranslation();
  const { data } = useModalState();
  const { width } = useWindowSize();
  const router = useRouter();
  const { closeModal } = useModalAction();
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const [countries, setcountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedStateoption, setSelectedStateOption] = useState();
  const [selectedCityOption, setSelectedCityOption] = useState();

  const AddAddress = (data) => {
    closeModal();
    const payload = {
      country_id: selectedCountry?.value,
      province_id: selectedState?.value,
      city_id: selectedCity?.value,
      address_title: data?.address_title,
      zip_code: data?.zip_code,
      address_line_1: data?.address_line_1,
      address_line_2: data?.address_line_2,
    };
    addAddressApi(payload).then((response) => {
      if (
        response?.statusCode &&
        ResponseStatusEnum.SUCCESS.includes(response?.statusCode)
      ) {
        router.reload();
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
    });
  };

  const EditAddress = (item) => {
    closeModal();

    const payload = {
      country_id: selectedCountry?.value,
      province_id: selectedState?.value,
      city_id: selectedCity?.value,
      address_title: item?.address_title,
      zip_code: item?.zip_code,
      address_line_1: item?.address_line_1,
      address_line_2: item?.address_line_2,
    };
    editAddressApi(data?.id, payload).then((response) => {
      if (
        response?.statusCode &&
        ResponseStatusEnum.SUCCESS.includes(response?.statusCode)
      ) {
        router.reload();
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
    });
  };

  function onSubmit(values: ContactFormValues, e: any) {
    if (data?.id !== undefined) {
      EditAddress(values);
    } else {
      AddAddress(values);
    }
  }

  const ListOfCountry = () => {
    const payload = {};
    listOfCountryApi(payload).then((response) => {
      const transformedData = response?.data?.map((item) => ({
        value: item.id,
        label: item.country_name,
      }));
      setcountries(transformedData);
    });
  };
  const ListOfState = (payload) => {
    listOfStateApi(payload).then((response) => {
      const transformedData = response?.data?.map((item) => ({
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

  const ListOfCity = (payload) => {
    listOfCityApi(payload).then((response) => {
      const transformedData = response?.data?.map((item) => ({
        value: item.id,
        label: item.city_name,
      }));
      setCities(transformedData);
    });
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: {
      address_title: data || data?.address_title ? data?.address_title : '',
      address_line_1: data || data?.address_line_1 ? data?.address_line_1 : '',
      address_line_2: data || data?.address_line_2 ? data?.address_line_2 : '',
      zip_code: data || data?.zip_code ? data?.zip_code : '',
    },
  });

  useEffect(() => {
    if (data?.id) {
      setSelectedStateOption({
        value: data.country_id,
        label: data.country_name,
      });
      setSelectedState({
        value: data?.province_id,
        label: data?.province_name,
      });
      setSelectedCity({
        value: data?.city_id,
        label: data?.city_name,
      });
    }

    ListOfCountry();
  }, []);

  const handleCountrySelectChange = (selectedOption) => {
    setSelectedStateOption(selectedOption);
    setSelectedCountry(selectedOption);
  };

  const handleCitySelectChange = (selectedOption) => {
    setSelectedCity(selectedOption);
  };

  const handleStateSelectChange = (selectedOption) => {
    setSelectedCityOption(selectedOption?.value);
    setSelectedCity(null);
    setSelectedState(selectedOption);
  };

  return (
    <div className="w-full md:w-[600px] lg:w-[900px] xl:w-[1000px] mx-auto p-5 sm:p-8 bg-brand-light rounded-md">
      <CloseButton onClick={closeModal} />
      <Heading variant="title" className="mb-8 -mt-1.5">
        {data?.id
          ? t('common:text-edit-delivery-address')
          : t('common:text-add-delivery-address')}
      </Heading>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid grid-cols-2 mb-6 gap-7">
          <Input
            variant="solid"
            label="Address Title*"
            {...register('address_title', { required: 'Title Required' })}
            error={errors.address_title?.message}
            placeholder="Enter Address Title"
          />
          <Input
            label="Address Line 1"
            {...register('address_line_1', {
              required: 'forms:address-required',
            })}
            error={errors.address_line_1?.message}
            className="text-brand-dark"
            variant="solid"
            placeholder="Enter Address Line 1"
          />

          <Input
            label="Address Line 2"
            {...register('address_line_2', {
              required: 'forms:address-required',
            })}
            error={errors.address_line_2?.message}
            className="text-brand-dark"
            variant="solid"
            placeholder="Enter Address Line 2"
          />

          <div className="block">
            <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
              Suburb
            </label>
            <Select
              value={selectedCity}
              onChange={handleCitySelectChange}
              options={cities || []}
            />
          </div>

          <div className="block">
            <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
              State
            </label>
            <Select
              value={selectedState}
              onChange={handleStateSelectChange}
              options={states || []}
            />
          </div>

          <Input
            type='number'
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
            error={errors.zip_code?.message}
            className="text-brand-dark"
            variant="solid"
            placeholder="Enter Postal code"
          />

          <div className="block">
            <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
              Country
            </label>
            <Select
              value={selectedStateoption}
              onChange={handleCountrySelectChange}
              options={countries || []}
            />
            <br />
          </div>

        </div>

        <div className="flex justify-end w-full">
          <Button className="h-11 md:h-12 mt-1.5" type="submit">
            {t('common:text-save-address')}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddAddressForm;
