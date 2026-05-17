import axios from 'axios';

const baseURL: any = process.env.NEXT_PUBLIC_BASE_URL;
const addressBaseURL: any = process.env.NEXT_PUBLIC_ADDRESS_BASE_URL;
const cartBaseURL: any = process.env.NEXT_PUBLIC_CART_BASE_URL;
const catalogBaseURL: any = process.env.NEXT_PUBLIC_CATALOG_BASE_URL;
const searchURL: any = process.env.NEXT_PUBLIC_SEARCH_BASE_URL;
const checkoutBaseURL: any = process.env.NEXT_PUBLIC_CHECKOUT_BASE_URL;
const paymentBaseURL: any = process.env.NEXT_PUBLIC_PAYMENT_BASE_URL;
export const catalogImageBaseURL: any =
  process.env.NEXT_PUBLIC_CATALOG_IMAGE_BASE_URL;
export const viewOrder: any = process.env.NEXT_PUBLIC_VIEW_ORDER_BASE_URL;
export const websiteURL: any = process.env.NEXT_PUBLIC_WEBSITE_URL;

const createAxiosInstance = (baseURL: string) => {
  const instance = axios.create({
    baseURL: baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  instance.interceptors.request.use(async (config) => {
    if (config && config.headers) {
      const authToken = sessionStorage.getItem('token');
      if (authToken) {
        config.headers['Authorization'] = `Bearer ${authToken}`;
      }
    }
    return config;
  });

  return instance;
};

const createNonAuthAxiosInstance = (
  baseURL: string,
  contentType = 'application/json'
) => {
  return axios.create({
    baseURL: baseURL,
    headers: {
      'Content-Type': contentType,
    },
  });
};

export const authSearchData = createAxiosInstance(searchURL);
export const authData = createAxiosInstance(baseURL);
export const addressAuthDataService = createAxiosInstance(addressBaseURL);
export const authWishlistService = createAxiosInstance(cartBaseURL);
export const authCatalogDataService = createAxiosInstance(catalogBaseURL);
export const authCheckoutDataService = createAxiosInstance(checkoutBaseURL);
export const authPaymentDataService = createAxiosInstance(paymentBaseURL);

export const nonAuthSearchData = createNonAuthAxiosInstance(searchURL);
export const nonAuthData = createNonAuthAxiosInstance(baseURL);
export const cartDataService = createNonAuthAxiosInstance(cartBaseURL);
export const authCartDataService = createAxiosInstance(cartBaseURL);
export const multipartData = createNonAuthAxiosInstance(
  baseURL,
  'multipart/form-data'
);
