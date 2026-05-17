import { useEffect, useState } from 'react';
import Button from '@components/ui/button';
import Heading from '@components/ui/heading';
import DeliverySchedule from './schedule';
import { useTranslation } from 'next-i18next';
import AddressGrid from '@components/address/address-grid';
import ContactBox from '@components/contact/contact-content';
import { useLoading } from './checkout-context';
import { availableCartApi } from 'src/api/cartApi';
import { toast } from 'react-toastify';

interface CheckoutProps {
  shippingCharges: any;
  orderData: any;
  payNowButton: any;
  checkoutId: any;
  setAllStepsCompleted: (completed: boolean) => void; // New prop to notify parent
}

if (typeof window !== 'undefined') {
  var token = sessionStorage.getItem('token');
}

const CheckoutDetails: React.FC<CheckoutProps> = ({
  shippingCharges,
  orderData,
  payNowButton,
  checkoutId,
  setAllStepsCompleted, // New prop to notify parent
}) => {
  const [addressData, setAddressData] = useState([]);
  const [bindIndex, setBindIndex] = useState(0);
  const [isDataAvailable, setIsDataAvailable] = useState(false);
  const [isContactAvailable, setIsContactAvailable] = useState(false);
  const [isDeliveryMethodAvailable, setIsDeliveryMethodAvailable] = useState(false);
  const [isPaymentOptionAvailable, setIsPaymentOptionAvailable] = useState(false);
  let { setCount } = useLoading();

  const [finalData, setFinalData] = useState({
    billingAddress: {},
    shippingAddress: {},
    contactDto: {},
  });

  const handleDataUpdate = (newData: any) => {
    let billingAddress;
    if (token) {
      billingAddress = {
        address_line_1: newData?.address_line_1,
        address_line_2: newData?.address_line_2,
        zip_code: newData?.zip_code,
        country_id: newData?.country_name?.value,
        province_id: newData?.province_name?.value,
        city: newData?.city_name
      }
    } else {
      billingAddress = {
        address_line_1: newData?.address_line_1,
        address_line_2: newData?.address_line_2,
        zip_code: newData?.zip_code,
        country_id: newData?.country_name?.value,
        province_id: newData?.province_name?.value,
        billing_city: newData?.city_name
      }
    }

    localStorage.setItem('billingAddress', JSON.stringify(billingAddress));
    if (newData != undefined) {
      setIsDataAvailable(true);
    } else {
      setIsDataAvailable(false);
    }
  };

  const handleDeliveryMethodData = (methodAvailable: boolean) => {
    setIsDeliveryMethodAvailable(methodAvailable);
  };

  const shippingCharge = (charge: any) => {
    shippingCharges(charge);
  };

  const SelectedContact = (contact: any) => {
    const contactDetails = {
      contact_name: contact?.contact_name,
      contact_no: contact?.contact_no,
      contact_email: contact?.email
    };

    localStorage.setItem('contactDetails', JSON.stringify(contactDetails));
    if (contact != undefined) {
      setIsContactAvailable(true);
    } else {
      setIsContactAvailable(false);
    }
  };

  const fetchCount = () => {
    var userToken = sessionStorage.getItem('token');
    var token = sessionStorage.getItem('CartToken');
    var uid = sessionStorage.getItem('id');
    let data;
    if (userToken) {
      data = {
        customer_id: parseInt(uid)
      };
    } else {
      data = {
        cart_token: token
      };
    }
    availableCartApi(data)
      .then((resp) => {
        setCount(resp.data.totalQuantity)
      })
      .catch((err) => {
        toast.error(err)
      })
  }

  useEffect(() => {
    fetchCount();
  }, [])

  useEffect(() => {
    const dataStepCompleted = isDataAvailable && isContactAvailable && isDeliveryMethodAvailable; // Check if address, contact, and delivery method steps are completed

    // If payment step is completed and address, contact, and delivery method steps are also completed, then all steps are completed
    const allStepsCompleted = dataStepCompleted;

    setAllStepsCompleted(allStepsCompleted);
  }, [isPaymentOptionAvailable, isDataAvailable, isContactAvailable, isDeliveryMethodAvailable, setAllStepsCompleted]);

  useEffect(() => {
    orderData(finalData);
    const allStepsCompleted = isDataAvailable && isContactAvailable && isDeliveryMethodAvailable; // Check if all required steps are completed
    setAllStepsCompleted(allStepsCompleted); // Notify parent component
  }, [finalData, isDataAvailable, isContactAvailable, isDeliveryMethodAvailable, orderData, setAllStepsCompleted]);

  const data = [
    {
      id: 1,
      title: 'text-delivery-address',
      component: <AddressGrid onDataUpdate={handleDataUpdate} />,
      completed: isDataAvailable,
    },
    {
      id: 2,
      title: 'text-delivery-options',
      component: (
        <DeliverySchedule
          prevData={addressData}
          onDataDeliveryMethod={() => handleDeliveryMethodData(true)}
          shippingCharge={shippingCharge}
        />
      ),
      completed: isDeliveryMethodAvailable,
    },
    {
      id: 3,
      title: 'text-contact-number',
      component: <ContactBox selectedContact={SelectedContact} />,
      completed: isContactAvailable,
    }
  ];

  const { t } = useTranslation('common');

  const changeItem = (itemIndex: any) => {
    if (itemIndex !== bindIndex) {
      setBindIndex(itemIndex);
    }
  };

  const isFormValid = (item: any, index: any) => {
    return item.completed;
  };

  return (
    <div className="border rounded-md border-border-base">
      {data?.map((item, index) => {
        return (
          <div
            key={index}
            className={`accordion__panel ${!(data?.length - 1 === index) ? 'border-b border-border-base' : ''
              } ${bindIndex !== index ? 'collapsed' : 'expanded'}
            `}
          >
            <div
              id={`index_${index}`}
              className="flex items-center p-4 pb-6 cursor-pointer sm:p-8 accordion__button"
              onClick={() => changeItem(index)} // Add click handler to open step directly
            >
              <span className="flex items-center justify-center font-semibold border-2 border-current rounded-full h-9 w-9 text-brand ltr:mr-3 rtl:ml-3">
                {index + 1}
              </span>
              <Heading>{t(item?.title)}</Heading>
            </div>
            <div
              data-aria-label={`index_${index}`}
              className="pb-6 ltr:pl-5 rtl:pr-5 sm:ltr:pl-9 sm:rtl:pr-9 lg:ltr:pl-20 lg:rtl:pr-20 sm:ltr:pr-9 sm:rtl:pl-9 ltr:pr-5 rtl:pl-5 accordion__content"
            >
              <div className="mb-6">{item?.component}</div>
              <div className="flex justify-between items-center">
                {!(data?.length === index) && index > 0 ? (
                  <Button
                    onClick={() => changeItem(index - 1)}
                    variant="formButton"
                    className="bg-brand text-brand-light rounded font-semibold font-[14px] px-4 py-3"
                  >
                    {t('button-previous-steps')}
                  </Button>
                ) : (
                  <></>
                )}
                {!(data?.length - 1 === index) ? (
                  <div className="ltr:text-right rtl:text-left">
                    <Button
                      onClick={() => changeItem(index + 1)}
                      disabled={!isFormValid(item, index)}
                      variant="formButton"
                      className="bg-brand text-brand-light rounded font-semibold font-[14px] px-4 py-3"
                    >
                      {t('button-next-steps')}
                    </Button>
                  </div>
                ) : (
                  <></>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CheckoutDetails;
