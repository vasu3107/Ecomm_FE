import Container from '@components/ui/container';
import Layout from '@components/layout/layout';
import ProductSingleDetails from '@components/product/product';
import DownloadApps from '@components/common/download-apps';
import RelatedProductFeed from '@components/product/feeds/related-product-feed';
import Breadcrumb from '@components/ui/breadcrumb';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GetServerSideProps } from 'next';
import Divider from '@components/ui/divider';
import {  useState } from 'react';

export default function ProductPage() {
  const [ subCategoryId,setSubCategoryId]= useState<number|null>(null);
  const [ productId,setProductId]= useState<number|null>(null);
  return (
    <>
      <Divider />
      <div className="pt-6 lg:pt-7">
        <Container>
          <Breadcrumb />
          <ProductSingleDetails setSubCategoryId={setSubCategoryId} setProductId={setProductId} />
        </Container>
      </div>
      <RelatedProductFeed uniqueKey="related-products" subCategoryId={subCategoryId!} productId={productId!} />
      <DownloadApps />
    </>
  );
}

ProductPage.Layout = Layout;

export const getServerSideProps: GetServerSideProps = async ({ locale }) => {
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
