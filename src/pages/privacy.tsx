import Layout from '@components/layout/layout';
import Container from '@components/ui/container';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { GetStaticProps } from 'next';
import DownloadApps from '@components/common/download-apps';
import { aboutSetting } from '@settings/about-setting';
import Seo from '@components/seo/seo';

export default function PrivacyPage() {
    const { t } = useTranslation('about');
    return (
        <>
            <Seo
                title="Privacy & Policy"
                description="Online Shopping for Women, Men, Kids Fashion & Lifestyle - TryMe"
                path="privacy"
            />
            <div className="py-1 lg:py-8 2xl:py-10">
                <Container>
                    <div className="flex flex-col w-full mx-auto max-w-[1200px]">
                        <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-2">
                            {t(aboutSetting.privacyPolicy)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.privacyPolicyDetails),
                            }}
                        />
                         <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose lg-mb:7 mb-4 mt-3 text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.privacyPolicySubDetails),
                            }}
                        />
                        <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mt-3 mb-2 lg:mb-2">
                            {t(aboutSetting.termsCondition)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.termsConditionOne),
                            }}
                        />
                         <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify mt-3 lg-mb:7 mb-4"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.termsConditionTwo),
                            }}
                        />
                         <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-2 mt-3">
                            {t(aboutSetting.privacy)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify lg-mb:7 mb-4"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.privacyDetails),
                            }}
                        />
                         <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-2 mt-3">
                            {t(aboutSetting.propertyRights)}
                        </h2>
                        <p
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.propertyRightsOne),
                            }}
                        />
                         <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify mt-3"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.propertyRightsTwo),
                            }}
                        />
                         <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify mt-3 lg-mb:7 mb-4"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.propertyRightsThree),
                            }}
                        />
                        <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-3 mt-3">
                            {t(aboutSetting.disclaimer)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify lg-mb:7 mb-4"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.disclaimerOne),
                            }}
                        />
                        <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold lg-mb:7 mb-3 mt-3">
                            {t(aboutSetting.liability)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify lg-mb:7 mb-4"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.liabilityOne),
                            }}
                        />
                        <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-3 mt-3">
                            {t(aboutSetting.virus)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify lg-mb:7 mb-4"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.virusDetails),
                            }}
                        />
                         <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold lg-mb:7px mb-4 mt-3">
                            {t(aboutSetting.thirdPartyCookie)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify lg-mb:7 mb-4"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.cokkiesDetails),
                            }}
                        />
                        <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold lg-mb:7px mb-4 mt-3">
                            {t(aboutSetting.pricing)}
                        </h2>
                        <div
                            className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose text-justify"
                            dangerouslySetInnerHTML={{
                                __html: t(aboutSetting.pricingDetails),
                            }}
                        />
                    </div>
                </Container>
            </div>
            <DownloadApps />
        </>
    );
}

PrivacyPage.Layout = Layout;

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
