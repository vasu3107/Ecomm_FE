// In this i have remove the dropdown of the city and add the input filed so comment that code.
import { useEffect, useState } from 'react';
import { TiPencil } from 'react-icons/ti';
import { AiOutlinePlus } from 'react-icons/ai';
import { RadioGroup } from '@headlessui/react';
import Button from '@components/ui/button';
import { useTranslation } from 'next-i18next';
import Input from '@components/ui/form/input';
import { Controller, useForm } from 'react-hook-form';
import Select from 'react-select';
import {
  addAddressApi,
  deleteAddressApi,
  editAddressApi,
  listofAddressApi,
} from '../../api/addressApi';
import TrashIcon from '@components/icons/trash-icon';
import CloseButton from '@components/ui/close-button';
import Heading from '@components/ui/heading';
import Modal from '@components/common/modal/modal';
import { getToken } from '../../utils/auth-check';
import {
  listOfCountryApi,
  listOfStateApi,
  listOfCityApi,
} from '../../api/commanApi';
import ComponentLoader from '@components/ui/loaders/component-loader';
interface ContactFormValues {
  address_line_1: string;
  address_line_2: string;
  zip_code: string;
  country_name: string;
  province_name: string;
  city_name: string;
  title: string;
}

const AddressGrid: React.FC<{ address?: any; onDataUpdate: any }> = ({
  address,
  onDataUpdate,
}) => {
  const { t } = useTranslation('common');
  const [addressList, setaddressList] = useState([]);
  const [modalEvent, setModalEvent] = useState(false);
  const [openAddress, setOpenAddress] = useState(false);
  const [deleteId, setDeleteId] = useState();
  const [selectedState, setSelectedState] = useState<
    SelectedOption | undefined
  >(undefined);
  const [countries, setcountries] = useState([]);
  const [states, setStates] = useState([]);
  const [selectedStateoption, setSelectedStateOption] = useState<
    SelectedOption | undefined
  >({ value: '6', label: 'Australia' });
  const [selectedCityOption, setSelectedCityOption] = useState({});
  const [guestUser, setGuestUser] = useState(false);
  const isToken = getToken();
  const [isEditId, setIsEditId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
    control,
    reset,
  } = useForm<ContactFormValues>({
    defaultValues: {},
  });

  const [selectedTitleOption, setSelectedTitleOption] = useState<
    SelectedOption | undefined
  >(undefined);

  const watchFields = watch()
  function handlePopupView(item: any) {
    setOpenAddress(true);
    if (item?.id) {
      setIsEditId(item && item?.id);
      setValue('title', item?.title);
      setSelectedTitleOption({
        label: item?.address_title,
        value: item?.address_title,
      });
      setValue('address_line_1', item?.address_line_1);
      setValue('address_line_2', item?.address_line_2);
      setValue('zip_code', item?.zip_code);
      setSelectedStateOption({
        value: item?.country_id,
        label: item?.country_name,
      });
      setSelectedState({
        label: item?.province_name,
        value: item?.province_id,
      });
      setValue('city_name', item?.city_name)
    } else {
      setIsEditId(null);
    }
  }

  function handleDeleteModal(item: any) {
    setModalEvent(true);
    setDeleteId(item?.id);
  }

  const ListOfAddress = () => {
    setIsLoading(true);
    const payload = {};
    listofAddressApi(payload).then((response) => {
      setaddressList(response?.data);
    }).catch((err) => {
      return err;
    }).finally(() => {
      setIsLoading(false)
    });
  };
  const DeleteAddress = () => {
    deleteAddressApi(deleteId)
      .then((response) => { })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        ListOfAddress();
      });
  };

  const onDeleteClick = () => {
    setModalEvent(false);
    DeleteAddress();
  };

  useEffect(() => {
    if (isToken == null) {
      setGuestUser(!guestUser);
    }
    if (isToken != null) {
      ListOfAddress();
    }
  }, []);

  const ListOfCountry = () => {
    setIsLoading(true)
    const payload = {};
    listOfCountryApi(payload).then((response) => {
      const transformedData = response?.data?.map((item: any) => ({
        value: item.id,
        label: item.country_name,
      }));
      setcountries(transformedData);
    }).catch((err) => {
      return err;
    }).finally(() => {
      setIsLoading(false);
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
    if (selectedStateoption) {
      const payload = {
        condition: {
          country_id: selectedStateoption?.value,
        },
      };
      ListOfState(payload);
    }
  }, [selectedStateoption]);

  function onSubmit(values: ContactFormValues, e: any) {
    setOpenAddress(false);
    const DirectAddress = {
      address_title: selectedTitleOption?.value,
      address_line_1: values?.address_line_1,
      address_line_2: values?.address_line_2,
      zip_code: values?.zip_code,
      country_id: 6,
      province_id: selectedState?.value,
      city: values?.city_name
    };
    if (isEditId != null) {
      editAddressApi(isEditId, DirectAddress).then((response) => {
        ListOfAddress();
      });
    } else {
      addAddressApi(DirectAddress).then((response) => {
        ListOfAddress();
      });
    }
    reset();
    setSelectedStateOption(undefined);
    setSelectedState(undefined);
  }

  const closeModal = () => {
    setModalEvent(false);
  };

  const closeAddressModal = () => {
    setOpenAddress(false);
    reset();
    setSelectedStateOption(undefined);
    setSelectedState(undefined);
  };

  address = address || [];

  const [selected, setSelected] = useState(address[0]);

  useEffect(() => {
    onDataUpdate ? onDataUpdate(selected) : 0;
  }, [onDataUpdate, selected]);

  useEffect(() => {
    ListOfCountry();
    setSelectedStateOption({ value: '6', label: 'Australia' });
  }, []);

  useEffect(() => {
    if (guestUser && watchFields?.address_line_1 && watchFields?.address_line_2 && watchFields?.zip_code && selectedStateoption && selectedState && selectedTitleOption) {
      onDataUpdate(watchFields)
    }
  }, [guestUser, onDataUpdate, selectedState, selectedStateoption, selectedTitleOption, watchFields])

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
  interface SelectedOption {
    label: string;
    value: string;
  }

  const handleSelectChange = (selectedTitleOption: any) => {
    setSelectedTitleOption(selectedTitleOption);
  };

  return (
    <div className="flex flex-col justify-between h-full -mt-4 text-15px md:mt-0">
      {isLoading && <ComponentLoader />}
      {!guestUser && (
        <RadioGroup
          value={selected}
          onChange={setSelected}
          className="space-y-4 md:grid md:grid-cols-2 md:gap-5 auto-rows-auto md:space-y-0"
        >
          <RadioGroup.Label className="sr-only">
            {t('address')}
          </RadioGroup.Label>
          {addressList?.length > 0 ? (
            addressList?.map((item: any, index: any) => (
              <RadioGroup.Option
                key={index}
                value={item}
                className={({ checked }) =>
                  `${checked ? 'border-brand' : 'border-border-base'}
                  border-2 relative focus:outline-none rounded-md p-5 block cursor-pointer min-h-[112px] h-full group address__box`
                }
              >
                <RadioGroup.Label
                  as="h3"
                  className="mb-2 -mt-1 font-semibold text-brand-dark "
                >
                  {item?.address_title}
                </RadioGroup.Label>
                <RadioGroup.Description
                  as="div"
                  className="leading-6 text-brand-muted"
                >
                  {item?.address_line_1},{item?.address_line_2},
                  <div>
                    {item?.city_name},{item?.province_name},{item?.country_name}
                    ,
                  </div>
                  {item?.zip_code}.
                </RadioGroup.Description>
                <div className="absolute z-10 flex transition-all ltr:right-3 rtl:left-3 top-3 lg:opacity-0 address__actions">
                  <button
                    onClick={() => handlePopupView(item)}
                    className="flex items-center justify-center w-6 h-6 text-base rounded-full bg-brand text-brand-light text-opacity-80"
                  >
                    <span className="sr-only">{t(item?.title)}</span>
                    <TiPencil />
                  </button>
                </div>
                {index !== 0 && (
                  <div className="absolute z-10 flex transition-all ltr:right-3 rtl:left-3 top-11 lg:opacity-0 address__actions">
                    <button
                      onClick={() => handleDeleteModal(item)}
                      className="flex items-center justify-center w-6 h-6 text-base rounded-full bg-red-600 text-brand-light text-opacity-80"
                    >
                      <span className="sr-only">{t(item?.title)}</span>
                      <TrashIcon />
                    </button>
                  </div>
                )}
              </RadioGroup.Option>
            ))
          ) : (
            <></>
          )}
          <button
            className="w-full border-2 transition-all border-border-base rounded font-semibold p-5 px-10 cursor-pointer text-brand flex justify-start hover:border-brand items-center min-h-[112px] h-full"
            onClick={handlePopupView}
          >
            <AiOutlinePlus size={18} className="ltr:mr-2 rtl:ml-2" />
            {t('text-add-address')}
          </button>
        </RadioGroup>
      )}

      {guestUser && (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid grid-cols-2 mb-6 gap-7">
            <div className="block">
              <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
                Address Title*
              </label>
              <Select
                className="h-12"
                options={titleOptions}
                value={selectedTitleOption}
                onChange={handleSelectChange}
                placeholder="Select"
              />
            </div>
            <Input
              label="Address Line 1*"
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
              {...register('address_line_2', {})}
              className="text-brand-dark"
              variant="solid"
              placeholder="Enter Address Line 2"
            />

            <div className="block">
              <Input
                label="Suburb"
                {...register('city_name', {})}
                className="text-brand-dark"
                variant="solid"
                placeholder="Enter Suburb"
              />
            </div>

            <div className="block">
              <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
                State*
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
                      setSelectedState(selectedOption);
                      field.onChange(selectedOption);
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
              label="Postal code*"
              {...register('zip_code', {
                required: 'forms:postalcode-required',
              })}
              type="text"
              error={errors.zip_code?.message}
              maxLength={4}
              onKeyPress={(e) => {
                if (e.key === '-' || e.key === '+' || e.key >= 'a' && e.key <= 'z' || e.key >= 'A' && e.key <= 'Z') {
                  e.preventDefault();
                }
              }}
              className="text-brand-dark"
              variant="solid"
              placeholder="Enter Postal code"
            />

            <div className="block">
              <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
                Country*
              </label>
              <Controller
                name="country_name"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={countries || []}
                    value={selectedStateoption}
                    onChange={(selectedOption) => {
                      setSelectedStateOption({ value: '6', label: 'Australia' } || selectedOption);
                      field.onChange(selectedOption);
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

          {!guestUser && (
            <div className="flex justify-end w-full">
              <Button className="h-11 md:h-12 mt-1.5" type="submit">
                {t('common:text-save-address')}
              </Button>
            </div>
          )}
        </form>
      )}

      <Modal open={openAddress} onClose={closeAddressModal}>
        <div className="w-full md:w-[600px] lg:w-[900px] xl:w-[1000px] mx-auto p-5 sm:p-8 bg-brand-light rounded-md">
          <Heading variant="title" className="mb-8 -mt-1.5">
            Address Details
          </Heading>
          <CloseButton onClick={closeAddressModal} />

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="grid grid-cols-2 mb-6 gap-7">
              <div className="block">
                <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
                  Address Title
                </label>
                <Controller
                  name="title"
                  control={control}
                  rules={!isEditId ? { required: 'Title is required.' } : {}}
                  render={({ field }) => (
                    <Select
                      {...field}
                      className="h-12"
                      options={titleOptions}
                      value={selectedTitleOption}
                      placeholder="Select..."
                      onChange={(selectedOption) => {
                        setSelectedTitleOption(selectedOption);
                        field.onChange(selectedOption);
                      }}
                      isOptionDisabled={(option) => option.disabled}
                    />
                  )}
                />
                {!isEditId && errors.title && (
                  <span className="my-2 text-13px text-brand-danger text-opacity-70">
                    {errors.title.message}
                  </span>
                )}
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
              />

              <Input
                label="Address Line 2"
                {...register('address_line_2', {})}
                className="text-brand-dark"
                variant="solid"
                placeholder="Enter Address Line 2"
              />

              <Input
                label="Suburb"
                {...register('city_name', {})}
                className="text-brand-dark"
                variant="solid"
                placeholder="Enter Suburb"
              />

              <div className="block">
                <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
                  State
                </label>
                <Controller
                  name="province_name"
                  control={control}
                  rules={!isEditId ? { required: 'State is required.' } : {}}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={states}
                      value={selectedState}
                      onChange={(selectedOption) => {
                        setSelectedCityOption(selectedOption?.value);
                        setSelectedState(selectedOption);
                        field.onChange(selectedOption);
                      }}
                    />
                  )}
                />
                {!isEditId && errors.province_name && (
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
                placeholder="Enter Postal code"
                onKeyPress={(e) => {
                  if (e.key === '-' || e.key === '+' || e.key >= 'a' && e.key <= 'z' || e.key >= 'A' && e.key <= 'Z') {
                    e.preventDefault();
                  }
                }}
              />

              <div className="block">
                <label className="block font-normal text-sm leading-none mb-3 cursor-pointer">
                  Country
                </label>
                <Controller
                  name="country_name"
                  control={control}

                  render={({ field }) => (
                    <Select
                      {...field}
                      options={countries || []}
                      value={selectedStateoption}
                      onChange={(selectedOption) => {
                        setSelectedStateOption({ value: '6', label: 'Australia' } || selectedOption);
                        field.onChange(selectedOption);
                      }}
                      isDisabled
                    />
                  )}
                />
                {!isEditId && errors.country_name && (
                  <span className="my-2 text-13px text-brand-danger text-opacity-70">
                    {errors.country_name.message}
                  </span>
                )}
              </div>

            </div>
            <div className="flex justify-end w-full">
              <Button className="h-11 md:h-12 mt-1.5" type="submit">
                {t('common:text-save-address')}
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      <Modal open={modalEvent} onClose={closeModal}>
        <div className="w-full md:w-[500px] lg:w-[600px] xl:w-[600px] mx-auto p-5 sm:p-8 bg-brand-light rounded-md">
          <Heading variant="title" className="mb-8 -mt-1.5">
            Are you sure you want to remove this record ?
          </Heading>
          <CloseButton onClick={closeModal} />
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              className="btn bg-brand w-36 h-10 border rounded-lg text-white"
              data-bs-dismiss="modal"
              onClick={closeModal}
            >
              Close
            </button>
            <button
              type="button"
              className="btn w-sm btn-danger bg-red-400 w-36 h-10 border rounded-lg text-white"
              id="delete-record"
              onClick={onDeleteClick}
            >
              Yes, Delete It!
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddressGrid;
