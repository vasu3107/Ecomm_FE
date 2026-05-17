import Layout from '@components/layout/layout';
import Container from '@components/ui/container';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { GetStaticProps } from 'next';
import DownloadApps from '@components/common/download-apps';
import { aboutSetting } from '@settings/about-setting';
import Image from '@components/ui/image';
import Seo from '@components/seo/seo';
import { footer } from '@components/layout/footer/data';
import Link from 'next/link';

const backgroundThumbnail = '/assets/images/aboutUsBanner.png';
const aboutUs1 = '/assets/images/about-us/fashion2.jpg';
const aboutUs3 = '/assets/images/about-us/fashion4.jpg';
const aboutUs4 = '/assets/images/about-us/fashion5.jpg';
const { social } = footer;

export default function TermsPage() {
  const { t } = useTranslation('about');
  return (
    <>
      <Seo
        title="About Us"
        description="Online Shopping for Women, Men, Kids Fashion & Lifestyle - TryMe"
        path="about-us"
      />
      <div
        className="flex justify-center h-[250px] lg:h-96 2xl:h-[500px] w-full bg-cover bg-no-repeat bg-center"
        style={{
          backgroundImage: `url(${backgroundThumbnail})`,
        }}
      ></div>
      <div className="py-4 lg:py-4 2xl:py-6">
        <Container>
          <div className="flex flex-col w-full mx-auto max-w-[1200px]">
            <h2 className="text-lg md:text-xl lg:text-[24px] text-brand-dark font-semibold mb-4 lg:mb-7">
              {t(aboutSetting.titleOne)}
            </h2>
            <h2 className="text-lg md:text-xl lg:text-[28px] text-center text-brand-dark font-semibold mb-4 lg:mb-7">
              {t(aboutSetting.tryMeTitle)}
            </h2>
            <h2 className="text-lg md:text-xl lg:text-[18px] text-center text-brand-dark font-semibold mb-4 lg:mb-7">
              {t(aboutSetting.exclusiveForLadies)}
            </h2>
            <div
              className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose"
              dangerouslySetInnerHTML={{
                __html: t(aboutSetting.descriptionOne),
              }}
            />

            <div className="my-4 lg:my-5">
              <h3 className="text-lg md:text-xl lg:text-[22px] text-brand-dark font-semibold mb-2 lg:mb-4">
                Our collection includes:
              </h3>
              <ul className="list-disc pl-5 text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose">
                <li>Lehenga-choli</li>
                <li>Salwar Kameez</li>
                <li>Ready-Made Dresses</li>
                <li>Anarkali</li>
                <li>Plazo Set</li>
                <li>Sarara Dress</li>
                <li>Western Outfits</li>
                <li>Fashion Accessories</li>
                <li>Men’s Kurta</li>
                <li>Kids Collection</li>
              </ul>
            </div>
            <div
              className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose"
              dangerouslySetInnerHTML={{
                __html: t(aboutSetting.descriptionThree),
              }}
            />
            <div className="flex justify-between items-start my-4 lg:my-3">
              <p className="text-brand-dark font-medium text-base lg:text-lg leading-7 2xl:text-[20px] lg:leading-loose lg:mt-4">
                {t(aboutSetting.titleThree)} &nbsp;
                <a href="mailto:info.trymefashionhub@gmail.com">info.trymefashionhub@gmail.com</a>.
                <div
                  className="text-sm leading-7 text-brand-dark opacity-70 lg:text-15px lg:leading-loose"
                  dangerouslySetInnerHTML={{
                    __html: t(aboutSetting.descriptionFive),
                  }}
                />

                {social && (
                  <ul className="flex flex-wrap justify-center mx-auto sm:justify-start">
                    {social?.map((item) => (
                      <li
                        className="transition hover:opacity-80 last:ltr:mr-0 md:ltr:mr-5 md:mx-0 ltr:mr-4 last:rtl:ml-0 rtl:ml-4 md:rtl:ml-5"
                        key={`social-list--key${item.id}`}
                      >
                        <Link href={item.path ? item.path : ''}>
                          <a rel="noreferrer">
                            <Image
                              src={item.image}
                              alt={item.name}
                              height={item.height}
                              width={item.width}
                              className="transform scale-85 md:scale-100"
                            />
                          </a>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </p>
              <p className="text-brand-dark font-medium text-base lg:text-lg leading-7 2xl:text-[20px] lg:leading-loose lg:mt-4 mb-3.5">
                {t(aboutSetting?.officeLocation)}
              </p>
            </div>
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
