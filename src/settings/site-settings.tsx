import { USFlag } from '@components/icons/language/USFlag';

export const siteSettings = {
  name: 'TryMe',
  description:
    'Online Shopping for Women, Men, Kids Fashion & Lifestyle - TryMe',
  author: {
    name: 'Shiv Infotech',
    websiteUrl: 'https://www.shivinfotech.co/',
    address: '',
  },
  logo: {
    url: '/assets/images/try_logo.png',
    alt: 'TryMe',
    href: '/',
    width: 160,
    height: 90,
  },
  defaultLanguage: 'en',
  currencyCode: 'AUD',
  site_header: {
    menu: [
      {
        id: 1,
        path: '/',
        label: 'Home',
      },
    ],
    languageMenu: [
      {
        id: 'en',
        name: 'English - EN',
        value: 'en',
        icon: <USFlag />,
      },
    ],
  },
};
