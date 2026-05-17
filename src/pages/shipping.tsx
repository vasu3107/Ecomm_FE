import Layout from '@components/layout/layout';
import Container from '@components/ui/container';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { GetStaticProps } from 'next';
import DownloadApps from '@components/common/download-apps';
import { aboutSetting, shippingSetting } from '@settings/about-setting';
import Seo from '@components/seo/seo';

export default function ShippingPage() {
    const { t } = useTranslation('about');
    return (
        <>
            <Seo
                title="Shipping Policy"
                description="Online Shopping for Women, Men, Kids Fashion & Lifestyle - TryMe"
                path="shipping"
            />
            <div className="py-1 lg:py-8 2xl:py-10">
                <Container>
                    <div className="flex flex-col w-full mx-auto max-w-[1200px]">
                        <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
                            {t(shippingSetting.shippingTitle)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(shippingSetting.standard),
                            }}
                        />
                        <div className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify">
                            {t(shippingSetting.delievery)}
                        </div>
                        <li className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(shippingSetting.deliveryDays)
                            }}
                            />
                        <div className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(shippingSetting.order)
                            }}
                        />
                        <div className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify">
                            {t(shippingSetting.note)}
                        </div>
                        <div className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify">
                            {t(shippingSetting.contact)}
                        </div>
                    </div>
                </Container>
            </div>
            <DownloadApps />
        </>
    );
}

ShippingPage.Layout = Layout;

export const getStaticProps: GetStaticProps = async ({ locale }) => {
    return {
        props: {
            ...(await serverSideTranslations(locale!, [
                'common',
                'forms',
                'menu',
                'about',
                'footer',
            ])),
        },
    };
};
