import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import Text from '@components/ui/text';
import Image from '@components/ui/image';
import Heading from '@components/ui/heading';
import Link from '@components/ui/link';
import LocationIcon from '@components/icons/location-icon';
import PhoneIcon from '@components/icons/contact/phone-icon';
import MailIcon from '@components/icons/contact/mail-icon';

const supportData = [
  {
    id: 1,
    slug: '/',
    name: 'Jessica Twain',
    thumbnail: '/assets/images/support/1.png',
  },
  {
    id: 1,
    slug: '/',
    name: 'Jason',
    thumbnail: '/assets/images/support/2.png',
  },
  {
    id: 1,
    slug: '/',
    name: 'Jessica',
    thumbnail: '/assets/images/support/3.png',
  },
  {
    id: 1,
    slug: '/',
    name: 'Hayden',
    thumbnail: '/assets/images/support/4.png',
  },
];

const data = [
  {
    id: 1,
    slug: '/',
    icon: (
      <LocationIcon className="w-12 lg:w-13 xl:w-[60px] h-12 lg:h-13 xl:h-[60px]" />
    ),
    name: 'text-office-location',
    description: 'text-office-location-details',
  },
  {
    id: 2,
    slug: '/',
    icon: (
      <PhoneIcon className="w-12 lg:w-13 xl:w-[60px] h-12 lg:h-13 xl:h-[60px]" />
    ),
    name: 'text-phone',
    description: 'text-phone-details',
  },
  {
    id: 3,
    slug: '/',
    icon: (
      <MailIcon className="w-12 lg:w-13 xl:w-[60px] h-12 lg:h-13 xl:h-[60px]" />
    ),
    name: 'text-email',
    description: 'text-email-details',
  },
];

interface Props {
  image?: HTMLImageElement;
}

const ContactSupport: FC<Props> = () => {
  const { t } = useTranslation('common');
  return (
    <div className="mb-0 3xl:ltr:pr-5 3xl:rtl:pl-5">
      {/* <Heading variant="heading" className="mb-3 lg:mb-4 xl:mb-5">
        {t('text-contact-us')}
      </Heading>
      <Text className="xl:leading-8">{t('contact-form-info-content')}</Text>
      <div className="flex mt-5 -mx-1">
        {supportData.map((item, idx) => (
          <Link
            href={item.slug}
            key={idx}
            className="mx-1 transition-all shrink-0 hover:opacity-90"
          >
            <Image
              src={item.thumbnail}
              alt={item.name}
              width={45}
              height={45}
            />
          </Link>
        ))}
      </div> */}
      {data.length > 0 && (
        <div className="px-5 lg:px-0 xl:px-12 max-w-[1420px] mx-auto space-y-7 pt-1">
          {data.map((item: any) => (
            <div
              key={`contact--key${item.id}`}
              className="flex flex-col max-w-xs lg:flex-row lg:max-w-none xl:ltr:pr-7 xl:rtl:pl-7"
            >
              <div className="shrink-0 w-14 xl:w-16">{item.icon}</div>
              <div className="mt-4 lg:ltr:pl-3 lg:rtl:pr-3 2xl:ltr:pl-4 2xl:rtl:pr-4 lg:mt-0">
                <Heading variant="title" className="mb-2 lg:mb-2.5 font-bold">
                  {t(item.name)}
                </Heading>
                <Text>{t(item.description)}</Text>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContactSupport;
