import { useEffect, useState } from 'react';
import { TiPencil } from 'react-icons/ti';
import { AiOutlinePlus } from 'react-icons/ai';
import { RadioGroup } from '@headlessui/react';
import { useTranslation } from 'next-i18next';
import {
  addContactApi,
  contactListApi,
  deleteContactApi,
  editContactApi,
} from '../../api/checkoutApi';
import Modal from '@components/common/modal/modal';
import Heading from '@components/ui/heading';
import CloseButton from '@components/ui/close-button';
import Button from '@components/ui/button';
import Input from '@components/ui/form/input';
import { useForm } from 'react-hook-form';
import { getToken } from '@utils/auth-check';
import TrashIcon from '@components/icons/trash-icon';
import { toast } from 'react-toastify';

interface ContactFormValues {
  contact_name: string;
  contact_no: string;
  email?: string;
  id: string;
}

const ContactBox: React.FC<{ items?: any, selectedContact: any }> = ({ selectedContact }) => {
  const { t } = useTranslation('common');
  let [contactData, setContactData] = useState();
  const [addEditModal, setAddEditModal] = useState(false);
  const isToken = getToken();
  const [guestUser, setGuestUser] = useState(false);
  const [modalEvent, setModalEvent] = useState(false);
  const [deleteId, setDeleteId] = useState();

  function edithandlePopupView(item: any) {
    setValue('contact_name', item?.contact_name);
    setValue('contact_no', item?.contact_no);
    setValue('id', item?.id);
    setAddEditModal(true);
  }

  function addhandlePopupView() {
    setAddEditModal(true);
  }
  const ContactList = () => {
    contactListApi().then((response) => {
      setContactData(response?.data);
    });
  };

  useEffect(() => {
    if (isToken == null) {
      setGuestUser(!guestUser);
    }
    if (isToken != null) {
      ContactList();
    }
  }, []);

  const [selected, setSelected] = useState();
  useEffect(() => {
    selectedContact ? selectedContact(selected) : 0;
  }, [selected, selectedContact]);

  const oncloseClick = () => {
    reset()
    setAddEditModal(false);
  };

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
    watch
  } = useForm<ContactFormValues>({
    defaultValues: {
      contact_no: '',
      contact_name: '',
      email: '',
      id: '',
    },
  });
  const watchFields = watch()

  const AddContact = (values: ContactFormValues) => {
    const payload = {
      contact_name: values?.contact_name,
      contact_no: values?.contact_no,
    };
    addContactApi(payload)
      .then((response) => {
        if (response.statusCode === 200) {
          toast.success(response.message)
        } else if (response.statusCode !== 200) {
          toast.error(response.message)
        }
      })
      .finally(() => {
        ContactList();
      });
  };

  const EditContact = (values: ContactFormValues) => {
    const payload = {
      contact_name: values?.contact_name,
      contact_no: values?.contact_no,
    };
    editContactApi(values?.id, payload)
      .then((response) => {
        if (response.statusCode === 200) {
          toast.success(response.message)
        } else if (response.statusCode !== 200) {
          toast.error(response.message)
        }
      })
      .finally(() => {
        ContactList();
      });
  };

  const DeleteContact = () => {
    deleteContactApi(deleteId)
      .then((response) => {
        if (response.statusCode === 200) {
          toast.success(response.message)
        } else if (response.statusCode !== 200) {
          toast.error(response.message)
        }
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        ContactList();
      });
  };

  function handleDeleteModal(item: any) {
    setModalEvent(true);
    setDeleteId(item?.id);
  }

  const onDeleteClick = () => {
    setModalEvent(false);
    DeleteContact();
  };

  const closeModal = () => {
    setModalEvent(false);
  };

  function onSubmit(values: ContactFormValues) {
    reset()
    setAddEditModal(false);
    if (values?.id) {
      EditContact(values);
    } else {
      AddContact(values);
    }
  }

  function onFormSubmit(values: ContactFormValues) {
    selectedContact(values);
  }

  useEffect(() => {
    if (watchFields?.contact_name && watchFields?.contact_no && watchFields?.email) {
      selectedContact(watchFields);
    }
  }, [selectedContact, watchFields])

  return (
    <>
      <div className="text-[15px] text-brand-dark ">
        {!guestUser && (
          <RadioGroup
            value={selected}
            onChange={setSelected}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 auto-rows-auto"
          >
            <RadioGroup.Label className="sr-only">
              {t('text-default')}
            </RadioGroup.Label>
            {contactData?.map((item: any, index: any) => (
              <RadioGroup.Option
                key={index}
                value={item}
                className={({ active, checked }) =>
                  `${active ? 'border-brand' : 'border-border-base'}
                  ${checked ? 'border-brand' : 'border-border-base'}
                  border-2 relative focus:outline-none rounded p-5 block cursor-pointer min-h-[112px] h-full group address__box`
                }
              >
                <RadioGroup.Label as="h2" className="mb-2 font-semibold">
                  {item?.contact_name}
                </RadioGroup.Label>
                <RadioGroup.Description as="div" className="opacity-70">
                  +{item?.contact_no}
                </RadioGroup.Description>

                <div className="absolute z-10 flex transition-all ltr:right-3 rtl:left-3 top-3 lg:opacity-0 address__actions">
                  <button
                    onClick={() => edithandlePopupView(item)}
                    className="flex items-center justify-center w-6 h-6 text-base rounded-full bg-brand text-brand-light text-opacity-80"
                  >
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
            ))}
            <button
              className="border-2 transition-all border-border-base rounded font-semibold p-5 px-10 cursor-pointer text-brand flex justify-start hover:border-brand items-center min-h-[112px] h-full"
              onClick={addhandlePopupView}
            >
              <AiOutlinePlus size={18} className="ltr:mr-2 rtl:ml-2" />
              {t('text-add-phone-number')}
            </button>
          </RadioGroup>
        )}
      </div>

      {guestUser && (
        <form onSubmit={handleSubmit(onFormSubmit)} noValidate>
          <div className="mb-6">
            <Input
              variant="solid"
              label="Contact Name *"
              {...register('contact_name', {
                required: 'forms:contact-title-required',
              })}
              error={errors.contact_name?.message}
              placeholder='Enter Contact name'
            />
          </div>
          <div className='mb-6'>
            <Input
              label={t('forms:label-email')}
              type="email"
              variant="solid"
              placeholder={t('forms:placeholder-email')}
              className="mb-4"
              {...register('email', {
                required: `${t('forms:email-required')}`,
                pattern: {
                  value:
                    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                  message: t('forms:email-error'),
                },
              })}
            />
          </div>
          <div className="mb-6">
            <Input
              type='text'
              variant="solid"
              label="Contact Number *"
              {...register('contact_no', {
                required: 'forms:contact-number-required',
              })}
              maxLength={10}
              onKeyPress={(e) => {
                if (e.key === '-' || e.key === '+' || e.key >= 'a' && e.key <= 'z' || e.key >= 'A' && e.key <= 'Z') {
                  e.preventDefault();
                }
              }}
              error={errors.contact_no?.message}
              placeholder='Enter Contact number'
            />
          </div>
        </form>
      )}

      <Modal open={addEditModal} onClose={oncloseClick}>
        <div className="w-full md:w-[400px] lg:w-[500px] xl:w-[500px] mx-auto p-5 sm:p-8 bg-brand-light rounded-md">
          <Heading variant="title" className="mb-8 -mt-1.5">
            Contact Details
          </Heading>
          <CloseButton onClick={oncloseClick} />

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="mb-6">
              <Input
                variant="solid"
                label="forms:label-contact-title"
                {...register('contact_name', {
                  required: 'forms:contact-title-required',
                })}
                error={errors.contact_name?.message}
                placeholder='Enter Contact name'
              />
            </div>
            <div className="mb-6">
              <Input
                type='text'
                variant="solid"
                label="forms:label-contact-number"
                {...register('contact_no', {
                  required: 'forms:contact-number-required',
                })}
                maxLength={10}
                onKeyPress={(e) => {
                  if (e.key === '-' || e.key === '+' || e.key >= 'a' && e.key <= 'z' || e.key >= 'A' && e.key <= 'Z') {
                    e.preventDefault();
                  }
                }}
                error={errors.contact_no?.message}
                placeholder='Enter Contact number'
              />
            </div>
            <Button className="h-11 md:h-12 w-full mt-1.5" type="submit">
              {t('common:text-save-number')}
            </Button>
          </form>
        </div>
      </Modal>

      <Modal open={modalEvent} onClose={closeModal}>
        <div className="w-full md:w-[500px] lg:w-[600px] xl:w-[600px] mx-auto p-5 sm:p-8 bg-brand-light rounded-md">
          <Heading variant="title" className="mb-8 -mt-1.5">
            Are you sure you want to remove this ?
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
    </>
  );
};

export default ContactBox;
