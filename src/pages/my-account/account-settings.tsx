import Layout from '@components/layout/layout';
import AccountLayout from '@components/my-account/account-layout';
import AccountDetails from '@components/my-account/account-details';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GetStaticProps } from 'next';
import Seo from '@components/seo/seo';
import { useEffect } from 'react';
import { availableCartApi } from 'src/api/cartApi';
import { useLoading } from '@components/checkout/checkout-context';
import { toast } from 'react-toastify';

if (typeof window !== 'undefined') {
  var token = sessionStorage.getItem('CartToken');
}
if (typeof window !== 'undefined') {
  var id = sessionStorage.getItem('id');
}
export default function AccountDetailsPage() {
  const { count, setCount } = useLoading();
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

  useEffect(() => {
    fetchCount();
  }, [])
  return (
    <>
      <Seo
        title="Account Settings"
        description="Online Shopping for Women, Men, Kids Fashion & Lifestyle - TryMe"
        path="my-account/account-settings"
      />
      <AccountLayout>
        <AccountDetails />
      </AccountLayout>
    </>
  );
}

AccountDetailsPage.Layout = Layout;

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale!, [
        'common',
        'forms',
        'menu',
        'footer',
      ])),
    },
  };
};
