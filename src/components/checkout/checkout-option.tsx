import { useState, useEffect } from 'react';
import { PaymentForm, CreditCard } from 'react-square-web-payments-sdk';
import { addPaymentApi } from 'src/api/checkoutApi';
import { getCartToken } from '@utils/auth-check';
import Modal from '@components/common/modal/modal';
import Heading from '@components/ui/heading';
import CloseButton from '@components/ui/close-button';
import { toast } from 'react-toastify';

import Image from 'next/image';
import useWindowSize from '@utils/use-window-size';
import { TiPencil } from 'react-icons/ti';
type Props = {
  buttonText?: string;
  getToken?: any;
  isDisableBtn: boolean;
};

type Item = {
  item: {
    buttonText: string;
  };
  isDisableBtn: boolean;
};

const CheckoutOption = ({
  item: { buttonText },
  isDisableBtn,
  setCheckoutIds,
}: Item) => {

  const [sourceId, setSourceId] = useState<any>();
  const [verificationToken, setVerificationToken] = useState();
  const [isPayDisabled, setIsPayDisabled] = useState<any>(false);
  const [checkoutId, setCheckoutId] = useState();
  const [openCard, setOpenCard] = useState<boolean>(false);
  const [saveCardDetails, setShowCardDetails] = useState<any>([]);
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

  useEffect(() => {
    setCheckoutIds(checkoutId);
  }, [checkoutId]);

  useEffect(() => {
    isDisableBtn(isPayDisabled);
  }, [isDisableBtn, isPayDisabled]);
  const { width } = useWindowSize();

  return (
    <>
      {!saveCardDetails?.brand && (
        <div className='border-b pb-4'>
          <button
            className="bg-brand rounded-lg px-4 py-2 text-white"
            onClick={openCardForm}
          >
            Add Card Details
          </button>
        </div>
      )}

      {saveCardDetails?.brand && (
        <div>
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

                  // setVerificationToken(verifiedBuyer?.token);
                  setSourceId(token?.token);

                  try {
                    // setVerificationToken(verifiedBuyer?.token);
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
                          setIsPayDisabled(true);
                          setOpenCard(false);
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

export default CheckoutOption;
