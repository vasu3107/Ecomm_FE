import Layout from '@components/layout/layout';
import CheckoutCard from '@components/checkout/checkout-card';
import Container from '@components/ui/container';
import CheckoutDetails from '@components/checkout/checkout-details';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Divider from '@components/ui/divider';
import Seo from '@components/seo/seo';
import { useState } from 'react';
import { useLoading } from '@components/checkout/checkout-context';
import ComponentLoader from '@components/ui/loaders/component-loader';
export default function CheckoutPage() {
  const [shipCharge, setShipCharge] = useState<string | undefined>();
  const [data, setData] = useState<any>();
  const [disablePayBtn, setDisablePayBtn] = useState<boolean>(true);
  const [checkoutIds, setCheckoutIds] = useState<any>();
  const [allStepsCompleted, setAllStepsCompleted] = useState<boolean>(false);
  const { isLoading } = useLoading();

  const shippingCharge = (charge: string) => {
    setShipCharge(charge);
  };

  const orderDatafromDetails = (data: any) => {
    setData(data);
  };

  const checkdisable = (value: boolean) => {
    setDisablePayBtn(value);
  };

  const handleCheckoutId = (id: any) => {
    setCheckoutIds(id);
  };

  return (
    <>
      {isLoading ? (
        <ComponentLoader />
      ) : (
        <>
          <Seo
            title="Checkout"
            description="Fastest E-commerce template built with React, NextJS, TypeScript, React-Query and Tailwind CSS."
            path="checkout"
          />
          <Container className="py-10 border-t 2xl:py-12 border-border-base checkout">
            <div className="flex flex-col mx-auto xl:max-w-screen-xl">
              <div className="flex flex-col flex-wrap grid-cols-1 gap-x-7 xl:gap-x-8 lg:grid lg:grid-cols-12">
                <div className="w-full col-start-1 col-end-9">
                  <CheckoutDetails
                    shippingCharges={shippingCharge}
                    orderData={orderDatafromDetails}
                    payNowButton={checkdisable}
                    checkoutId={handleCheckoutId}
                    setAllStepsCompleted={setAllStepsCompleted}
                  />
                </div>
                <div className="w-full col-start-9 col-end-13 mt-7 lg:mt-0">
                  <CheckoutCard
                    chargeOfShipping={shipCharge}
                    Finaldata={data}
                    disablePayBtn={disablePayBtn}
                    checkoutIds={checkoutIds}
                    allStepsCompleted={allStepsCompleted}
                  />
                </div>
              </div>
            </div>
          </Container>
          <Divider />
        </>
      )}
    </>
  );
}

CheckoutPage.Layout = Layout;

export const getStaticProps = async ({ locale }: any) => {
  return {
    props: {
      ...(await serverSideTranslations(locale, [
        'common',
        'forms',
        'menu',
        'footer',
      ])),
    },
  };
};
