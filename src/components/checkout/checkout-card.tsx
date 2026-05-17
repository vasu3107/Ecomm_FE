import Link from 'next/link';
import usePrice from '@framework/product/use-price';
import { useCart } from '@contexts/cart/cart.context';
import Text from '@components/ui/text';
import Button from '@components/ui/button';
import { CheckoutItem } from '@components/checkout/checkout-card-item';
import { CheckoutCardFooterItem } from './checkout-card-footer-item';
import { useTranslation } from 'next-i18next';
import { ROUTES } from '@utils/routes';
import { capturePaymentApi, checkoutApi } from '../../api/checkoutApi';
import { getCartToken } from '@utils/auth-check';
import { availableCartApi, deleteCartApi, listofCartApi } from '../../api/cartApi';
import { useState, useEffect, FC } from 'react';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import { ResponseStatusEnum } from '@utils/enums';
import useWindowSize from '@utils/use-window-size';
import { useLoading } from './checkout-context';

import { PaymentForm, CreditCard } from 'react-square-web-payments-sdk';
import { addPaymentApi } from 'src/api/checkoutApi';
import Modal from '@components/common/modal/modal';
import Heading from '@components/ui/heading';
import CloseButton from '@components/ui/close-button';
import Image from 'next/image';
import { TiPencil } from 'react-icons/ti';
interface Props {
  chargeOfShipping: any;
  Finaldata: any;
  disablePayBtn: any;
  checkoutIds: any;
  allStepsCompleted: boolean; // New prop to manage steps completion status
  isDisableBtn: boolean;
  item: {
    buttonText: string;
  };
}

const CheckoutCard = ({ chargeOfShipping, Finaldata, disablePayBtn, checkoutIds, allStepsCompleted, isDisableBtn }: Props) => {
  const getToken = getCartToken();
  let ID: any;
  if (typeof window !== 'undefined') {
    var token = sessionStorage.getItem('CartToken');
  }
  if (typeof window !== 'undefined') {
    var loggedInToken = sessionStorage.getItem('token');
  }
  if (typeof window !== 'undefined') {
    var id = sessionStorage.getItem('id');
  }

  const { t } = useTranslation('common');
  const { isEmpty, resetCart } = useCart();
  const router = useRouter();
  const [isDisable, setIsDisable] = useState<boolean>(disablePayBtn);
  const { width } = useWindowSize();
  const { formData, cartList, setCartList, setCount, setIsLoading, setFormData, contextDeliveryType } = useLoading();
  const [isPayDisabled, setIsPayDisabled] = useState(false);
  const [showPaymentButton, setShowPaymentButton] = useState(true);

  const fetchCount = () => {
    var userToken = sessionStorage.getItem('token');
    let data;
    if (userToken) {
      data = {
        customer_id: parseInt(id)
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

  const Order = () => {
    const data: any = localStorage.getItem('billingAddress');
    const contact: any = localStorage.getItem('contactDetails');

    const parsedData = JSON.parse(data);
    const contactParsedData = JSON.parse(contact);

    const convertedBillingAddress = {
      billing_address_title: "billing",
      billing_address_line_1: parsedData?.address_line_1,
      billing_address_line_2: parsedData?.address_line_2,
      billing_zip_code: parsedData?.zip_code,
      billing_country_id: 6,
      billing_province_id: parsedData?.province_id,
      billing_city: parsedData?.billing_city
    };

    const convertedShippingAddress = {
      shipping_address_title: "shipping",
      shipping_address_line_1: !contextDeliveryType ? formData?.address_line_1 : parsedData?.address_line_1,
      shipping_address_line_2: !contextDeliveryType ? formData?.address_line_2 : parsedData?.address_line_2,
      shipping_zip_code: !contextDeliveryType ? formData?.zip_code : parsedData?.zip_code,
      shipping_country_id: 6,
      shipping_province_id: !contextDeliveryType ? formData?.province_name : parsedData?.province_id,
      shipping_city: !contextDeliveryType ? formData?.city_name : parsedData?.billing_city
    }

    const payload = {
      billingAddress: convertedBillingAddress,
      shippingAddress: convertedShippingAddress,
      contactDto: contactParsedData,
      cart_token: loggedInToken ? token : getToken,
      shipping_charge: chargeOfShipping?.replace('$', ''),
      delivery_options: 'Online',
    };
    setIsLoading(true)
    checkoutApi(payload)
      .then((response) => {
        const capturePayload = {
          order_id: response.data,
          payment_id: ID,
        };

        capturePaymentApi(capturePayload);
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
          router.push({
            pathname: ROUTES.ORDER,
            query: { id: response.data },
          });
          setFormData({})
        } else {
          toast.error(response?.message, {
            position: width! > 768 ? 'bottom-right' : 'top-right',
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
          setFormData({})
        }
        deleteAll();
      })
      .catch((error) => {
        toast.error('Failed to Place Order', {
          position: width! > 768 ? 'bottom-right' : 'top-right',
          autoClose: 1500,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
        toast?.error(error?.response?.data?.message);
      })
      .finally(() => {
        setIsLoading(false)
        setFormData({})
      });
  };

  const deleteAll = () => {
    resetCart();
    const payload = {
      cart_token: loggedInToken ? token : getToken,
    };
    deleteCartApi(payload).then((response) => {
      fetchCount();
    });
  };
  function orderHeader() {
    Order();
  }

  const CartList = () => {
    let payload = {};
    if (getToken) {
      payload = {
        cart_token: loggedInToken ? token : getToken,
      };
    }
    listofCartApi(payload).then((response) => {
      setCartList(response?.data);
    });
  };

  useEffect(() => {
    CartList();
    setIsDisable(disablePayBtn);
  }, [disablePayBtn]);

  const chargeOfShipping1 = parseFloat(chargeOfShipping?.replace('$', ''));
  const total1 = cartList?.total + chargeOfShipping1;
  const { price: chargeOfShippingTotal } = usePrice({
    amount: chargeOfShipping1,
    currencyCode: 'AUD',
  });
  const { price: subtotal } = usePrice({
    amount: cartList?.total,
    currencyCode: 'AUD',
  });
  const { price: finalTotal } = usePrice({
    amount: total1,
    currencyCode: 'AUD',
  });
  const checkoutFooter = [
    {
      id: 1,
      name: t('text-sub-total'),
      price: subtotal,
    },
    {
      id: 2,
      name: t('text-shipping'),
      price: chargeOfShippingTotal,
    },
    {
      id: 3,
      name: t('text-total'),
      price: finalTotal,
    },
  ];

  const [sourceId, setSourceId] = useState();
  const [verificationToken, setVerificationToken] = useState();
  const [checkoutId, setCheckoutId] = useState();
  const [openCard, setOpenCard] = useState(false);
  const [saveCardDetails, setShowCardDetails] = useState([]);
  const sessionToken = getCartToken();
  if (typeof window !== 'undefined') {
    var dataSchedule = sessionStorage.getItem('data_schedule')
  }

  const openCardForm = () => {
    setOpenCard(true);
  };
  const closeCard = () => {
    setOpenCard(false);
  };

  return (
    <>
      <div className="px-4 py-1 border rounded-md border-border-base text-brand-light xl:py-6 xl:px-7">
        <div className="flex pb-2 text-sm font-semibold rounded-md text-heading">
          <span className="font-medium text-15px text-brand-dark">
            {t('text-product')}
          </span>
          <span className="font-medium ltr:ml-auto rtl:mr-auto shrink-0 text-15px text-brand-dark">
            {t('text-sub-total')}
          </span>
        </div>
        {!isEmpty ? (
          cartList?.listCart?.map((item: any) => (
            <CheckoutItem item={item} key={item.id} />
          ))
        ) : (
          <p className="py-4 text-brand-danger text-opacity-70">
            {t('text-empty-cart')}
          </p>
        )}
        {checkoutFooter.map((item: any) => (
          <CheckoutCardFooterItem item={item} key={item.id} />
        ))}

        {isPayDisabled && (
          <Button
            variant="formButton"
            className={`w-full mt-8 mb-5 bg-brand text-brand-light rounded font-semibold px-4 py-3 transition-all 
          ${isEmpty ? 'disabled' : ''}`}
            onClick={!isEmpty && allStepsCompleted ? orderHeader : undefined} // Use the allStepsCompleted state to enable/disable button
            disabled={!allStepsCompleted} // Use the allStepsCompleted state to enable/disable button
          >
            {t('button-order-now')}
          </Button> //order api call
        )}

        {showPaymentButton && !saveCardDetails?.brand && (
          <div className='border-b pb-4'>
            <Button
              onClick={openCardForm}
              variant="formButton"
              className={`w-full mt-8 mb-5 bg-brand text-brand-light rounded font-semibold px-4 py-3 transition-all ${isEmpty ? 'disabled' : ''}`}
              disabled={!allStepsCompleted} // Use the allStepsCompleted state to enable/disable button
            >
              {t('button-order-now')}
            </Button>
          </div> //payment pop up
        )}

        {saveCardDetails?.brand && (
          <div className='pt-4 pb-4'>
            <div className="bg-ecedf1 flex border items-center  rounded-md">
              <div className="flex justify-start items-center w-full">
                <div className="mx-3 my-3">
                  {(() => {
                    switch (saveCardDetails?.brand) {
                      case 'VISA':
                        return (
                          <Image
                            src="/assets/visa.jpg"
                            alt="Visa"
                            width={60}
                            height={40}
                            className="border rounded-xl"
                          />
                        );
                      case 'MASTERCARD':
                        return (
                          <Image
                            src="/assets/mastercard.png"
                            alt="Master Card"
                            width={60}
                            height={40}
                            className="border rounded-xl"
                          />
                        );
                      default:
                        return (
                          <Image
                            src="/assets/defaultcard.png"
                            alt="Master Card"
                            width={60}
                            height={40}
                            className="border rounded-xl"
                          />
                        );
                    }
                  })()}
                </div>
                <div className="text-black font-semibold">
                  {' '}
                  &middot; &middot; &middot; &middot; {saveCardDetails?.last4}
                </div>
              </div>
              <div className='mr-5'>
                <button
                  onClick={openCardForm}
                  className="flex items-center justify-center w-6 h-6 text-base rounded-full bg-brand text-brand-light text-opacity-80"
                >
                  <TiPencil />
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
      <Text className="mt-8">
        {t('text-by-placing-your-order')}{' '}
        <Link href={ROUTES.TERMS}>
          <a className="font-medium underline text-brand" target="_blank">
            {t('text-terms-of-service')}{' '}
          </a>
        </Link>
        {t('text-and')}{' '}
        <Link href={ROUTES.PRIVACY}>
          <a className="font-medium underline text-brand" target="_blank">
            {t('text-privacy')}
          </a>
        </Link>
        . {t('text-credit-debit')}
      </Text>
      <Text className="mt-4">{t('text-bag-fee')}</Text>

      <Modal open={openCard} onClose={closeCard}>
        <div className="w-full md:w-[500px] lg:w-[600px] xl:w-[570px] sm:w-[500px] mx-auto p-5 sm:p-8 bg-brand-light rounded-md">
          <Heading variant="title" className="mb-8 -mt-1.5">
            Card Details
          </Heading>
          <CloseButton onClick={closeCard} />
          <div className="w-full bg-white rounded-xl xl:w-[500px]">
            <h3 className="text-brand-dark opacity-60 mb-3">Enter card info</h3>
            <div>
              <PaymentForm
                applicationId={`${process.env.NEXT_PUBLIC_PAYMENT_TOKEN}`}
                cardTokenizeResponseReceived={async (token, verifiedBuyer) => {

                  setVerificationToken(verifiedBuyer?.token);
                  setSourceId(token?.token);

                  try {
                    setVerificationToken(verifiedBuyer?.token);
                    setSourceId(token?.token);

                    setShowCardDetails(token?.details?.card);
                    const payload = {
                      cart_token: sessionToken,
                      source_id: token?.token,
                      verification_token: verifiedBuyer?.token,
                    };
                    const payloadDataSchedule = {
                      cart_token: sessionToken,
                      source_id: token?.token,
                      verification_token: verifiedBuyer?.token,
                      shipping_charge: 10
                    };
                    const response = await addPaymentApi(dataSchedule === 'Home Delivery' ? payloadDataSchedule : payload)
                      .then((response) => {
                        if (response.statusCode !== 200) {
                          setIsPayDisabled(false);
                          toast.error(response.message)
                        } else if (response.statusCode === 200) {
                          ID = response.data.id;
                          setIsPayDisabled(true);
                          orderHeader();
                          setOpenCard(false);
                          setShowPaymentButton(false);
                          toast.success(response.message)
                        }
                        setCheckoutId(response?.data?.id);
                      })
                      .catch(() => {
                        toast.error('Card verification failed', {
                          position: width! > 768 ? 'bottom-right' : 'top-right',
                          autoClose: 1500,
                          hideProgressBar: false,
                          closeOnClick: true,
                          pauseOnHover: true,
                          draggable: true,
                        });
                      })
                  } catch (error) {
                    return error;
                  }
                }}
                createVerificationDetails={() => ({
                  amount: '1.00',
                  billingContact: {
                    addressLines: ['123 Main Street', 'Apartment 1'],
                    familyName: 'Doe',
                    givenName: 'John',
                    countryCode: 'GB',
                    city: 'Australia',
                  },
                  currencyCode: 'AUD',
                  intent: 'CHARGE',
                })}
                locationId={`${process.env.NEXT_PUBLIC_LOCATION_ID}`}
              >
                <CreditCard
                  buttonProps={{
                    css: {
                      backgroundColor: '#277AAE',
                      fontSize: '14px',
                      color: '#fff',
                      '&:hover': {
                        backgroundColor: '#277AAE',
                      },
                      cursor: isPayDisabled ? 'not-allowed' : 'pointer',
                    },
                  }}
                >
                  {' '}
                  <span>Verify Card</span>
                </CreditCard>
              </PaymentForm>
            </div>
          </div>
        </div>
      </Modal>

    </>
  );
};

export default CheckoutCard;