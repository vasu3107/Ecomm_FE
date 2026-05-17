import Layout from '@components/layout/layout';
import Container from '@components/ui/container';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { GetStaticProps } from 'next';
import DownloadApps from '@components/common/download-apps';
import { termsSetting } from '@settings/about-setting';
import Seo from '@components/seo/seo';

export default function TermsPage() {
    const { t } = useTranslation('about');
    return (
        <>
            <Seo
                title="Terms And Conditions"
                description="Online Shopping for Women, Men, Kids Fashion & Lifestyle - TryMe"
                path="terms"
            />
            <div className="py-1 lg:py-8 2xl:py-10">
                <Container>
                    <div className="flex flex-col w-full mx-auto max-w-[1200px]">
                        <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
                            {t(termsSetting.retrurnTitle)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.refundQuality),
                            }}
                        />
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose mt-2 text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.refundUnable),
                            }}
                        />
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose mt-2 text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.refundNote),
                            }}
                        />
                        <p className="text-brand-dark font-medium text-base lg:text-lg leading-7 2xl:text-[20px] mt-2 lg:leading-loose lg:mt-4 mb-2">
                            {t(termsSetting.refundMail)} &nbsp;
                            <a href="mailto:info.trymefashionhub@gmail.com">info.trymefashionhub@gmail.com</a>.
                        </p>
                        <p className="text-brand-dark font-medium text-base lg:text-lg leading-7 2xl:text-[20px] lg:leading-loose lg:mt-1 mb-3.5">
                            {t(termsSetting.refundStore)}
                        </p>
                        {/* <div
                            className="pt-2 text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.titleDescriptionTwo),
                            }}
                        />
                        <h2 className="pt-4 text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
                            {t(termsSetting.titlePrivacy)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.titlePrivacyDesc),
                            }}
                        />
                        <h2 className="pt-4 text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
                            {t(termsSetting.titleProperty)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.titlePropertyDesc),
                            }}
                        />
                        <h2 className="pt-4 text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
                            {t(termsSetting.titleDisclaimer)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.titleDisclaimerDesc),
                            }}
                        />
                        <h2 className="pt-4 text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
                            {t(termsSetting.limitation)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.limitationDesc),
                            }}
                        />
                        <h2 className="pt-4 text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
                            {t(termsSetting.viruses)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.virusesDes),
                            }}
                        />
                        <h2 className="pt-4 text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
                            {t(termsSetting.thirdParty)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.thirdPartyDes),
                            }}
                        />
                         <h2 className="pt-4 text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
                            {t(termsSetting.shipping)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.shippingDesc),
                            }}
                        />
                        <h2 className="pt-4 text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
                            {t(termsSetting.pricing)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.pricingDes),
                            }}
                        />
                        <h2 className="pt-4 text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
                            {t(termsSetting.noRefund)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(termsSetting.noRefundDec),
                            }}
                        /> */}
                    </div>
                </Container>
            </div>

            <DownloadApps />
        </>
    );
}

TermsPage.Layout = Layout;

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
