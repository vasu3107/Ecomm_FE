import React from 'react';
import Layout from '@components/layout/layout';
import AccountLayout from '@components/my-account/account-layout';
import OrderTable from '@components/order/order-table';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Seo from '@components/seo/seo';
export default function OrdersTablePage() {
  return (
    <>
      <Seo
        title="Orders"
        description="Online Shopping for Women, Men, Kids Fashion & Lifestyle - TryMe"
        path="my-account/orders"
      />
      <AccountLayout>
          <OrderTable />
      </AccountLayout>
    </>
  );
}

OrdersTablePage.Layout = Layout;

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
