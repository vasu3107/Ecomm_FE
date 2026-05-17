import {
  CAPTURE_PAYMENT,
  CHECKOUT,
  CONTACT,
  CONTACT_LIST,
  LIST_OF_ORDER,
  PAYMENT,
  VIEW_ORDER,
  VIEW_SHIPPING_CHARGE,
} from './apiRoutes';
import { authCheckoutDataService, authPaymentDataService } from './baseUrl';

export const viewShippingChargeApi = async (data: {}) => {
  const response = await authCheckoutDataService.post(
    VIEW_SHIPPING_CHARGE,
    data
  );
  return response?.data;
};

export const checkoutApi = async (data:{}) => {
  const response = await authCheckoutDataService.post(CHECKOUT, data);
  return response?.data;
};

export const contactListApi = async () => {
  const response = await authCheckoutDataService.get(CONTACT_LIST);
  return response?.data;
};

export const addContactApi = async (data: {}) => {
  const response = await authCheckoutDataService.post(CONTACT, data);
  return response?.data;
};

export const editContactApi = async (id: number, data: {}) => {
  const response = await authCheckoutDataService.put(`${CONTACT}/${id}`, data);
  return response?.data;
};

export const addPaymentApi = async (data: {}) => {
  const response = await authPaymentDataService.post(PAYMENT, data);
  return response?.data;
};

export const listOfOrderApi = async (data: {}) => {
  const response = await authCheckoutDataService.post(LIST_OF_ORDER, data);
  return response?.data;
};

export const viewOrderApi = async (id: number) => {
  const response = await authCheckoutDataService.get(`${VIEW_ORDER}/${id}`);
  return response?.data;
};

export const capturePaymentApi = async (data: {}) => {
  const response = await authPaymentDataService.post(CAPTURE_PAYMENT, data);
  return response?.data;
};

export const deleteContactApi = async (id: any) => {
  const response = await authCheckoutDataService.delete(`${CONTACT}/${id}`);
  return response?.data;
};