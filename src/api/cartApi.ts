import { AVAILABLE_CART, CART, LIST_OF_CART, MERGE_CART } from './apiRoutes';
import { authCartDataService, authData, cartDataService, nonAuthData } from './baseUrl';

export const listofCartApi = async (data: {}) => {
  const response = await cartDataService.post(LIST_OF_CART, data);
  return response?.data;
};

export const updateCartApi = async (data: {}) => {
  const response = await cartDataService.put(CART, data);
  return response?.data;
};

export const deleteCartApi = async (data: {}) => {
  const response = await cartDataService.delete(CART, { data });
  return response?.data;
};

export const addCartApi = async (data: {}) => {
  const authToken = sessionStorage.getItem('token');
  if (!authToken) {
    const response = await cartDataService.post(CART, data);
    return response?.data;
  } else {
    const response = await authCartDataService.post(CART, data);
    return response?.data;
  }
};

export const mergeCartApi = async (data: {}) => {
  const response = await cartDataService.post(MERGE_CART, data);
  return response?.data;
};

export const availableCartApi = async (data: {}) => {
  const response = await cartDataService.post(AVAILABLE_CART, data);
  return response?.data;
};
