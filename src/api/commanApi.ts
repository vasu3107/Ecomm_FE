import { CITYLIST, COUNTRYLIST, STATELIST, SEARCH_SUPPORT } from './apiRoutes';
import { addressAuthDataService, nonAuthData, nonAuthSearchData } from './baseUrl';

export const listOfCountryApi = async (data: {}) => {
  const response = await addressAuthDataService.post(COUNTRYLIST, data);
  return response?.data;
};

export const listOfStateApi = async (data: {}) => {
  const response = await addressAuthDataService.post(STATELIST, data);
  return response?.data;
};

export const listOfCityApi = async (data: {}) => {
  const response = await addressAuthDataService.post(CITYLIST, data);
  return response?.data;
};

export const supportApi = async (data: {}) => {
  const response = await nonAuthSearchData.post(SEARCH_SUPPORT, data);
  return response?.data;
};