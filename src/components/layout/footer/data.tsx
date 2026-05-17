import { title } from "process";

export const footer = {
  widgets: [
    {
      id: 1,
      widgetTitle: 'widget-title-about',
      lists: [
        {
          id: 1,
          title: 'link-about-us',
          path: '/about-us',
        },
        {
          id: 2,
          title: 'link-contact-us',
          path: '/contact-us',
        },
        {
          id: 3,
          title: 'link-privacy',
          path: '/privacy',
        },
        {
          id: 4,
          title: 'link-return-policy',
          path: '/return-policy',
        },
        {
          id: 5,
          title: 'link-shipping-policy',
          path: '/shipping',
        },
      ],
    },
    {
      id: 2,
      widgetTitle: 'widgets-address',
      lists: [
        {
          id: 1,
          title: 'widgets-address-data',
          path: '/',
        },
        {
          id: 2,
          title: 'widgets-address-contact-data',
          path: '/return-policy',
        },
        {
          id: 3,
          title: 'widgets-address-mail-data',
          path: '/return-policy',
        },
      ],
    },
    ],
    payment: [
      {
      id: 1,
      path: '/',
      image: '/assets/images/payment/mastercard.svg',
      name: 'payment-master-card',
      width: 34,
      height: 20,
    },
    {
      id: 2,
      path: '/',
      image: '/assets/images/payment/visa.svg',
      name: 'payment-visa',
      width: 50,
      height: 20,
    },
    // {
    //   id: 3,
    //   path: '/',
    //   image: '/assets/images/payment/paypal.svg',
    //   name: 'payment-paypal',
    //   width: 76,
    //   height: 20,
    // },
    // {
    //   id: 4,
    //   path: '/',
    //   image: '/assets/images/payment/jcb.svg',
    //   name: 'payment-jcb',
    //   width: 26,
    //   height: 20,
    // },
    // {
    //   id: 5,
    //   path: '/',
    //   image: '/assets/images/payment/skrill.svg',
    //   name: 'payment-skrill',
    //   width: 39,
    //   height: 20,
    // },
  ],
  social: [
    {
      id: 1,
      path: 'https://www.facebook.com/trymefashionhub?mibextid=ZbWKwL',
      image: '/assets/images/social/facebook.svg',
      name: 'facebook',
      width: 20,
      height: 20,
    },
    {
      id: 3,
      path: 'https://www.instagram.com/trymefashionhub?igsh=MWdyYmk0ZGE4ZzN4eA==',
      image: '/assets/images/social/instagram.svg',
      name: 'instagram',
      width: 20,
      height: 20,
    },
  ],
};
