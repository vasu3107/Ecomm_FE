import { ADD_EDIT_DELETE_ADDRESS, LIST_OF_ADDRESS } from './apiRoutes';
import { addressAuthDataService } from './baseUrl';

export const listofAddressApi = async (data: {}) => {
  const response = await addressAuthDataService.post(LIST_OF_ADDRESS, data);
  return response?.data;
};

export const addAddressApi = async (data: {}) => {
  const response = await addressAuthDataService.post(
    ADD_EDIT_DELETE_ADDRESS,
    data
  );
  return response?.data;
};

export const editAddressApi = async (id: {}, data: {}) => {
  const response = await addressAuthDataService.put(
    `${ADD_EDIT_DELETE_ADDRESS}/${id}`,
    data
  );
  return response?.data;
};

export const deleteAddressApi = async (id : any) => {
  const response = await addressAuthDataService.delete(
    `${ADD_EDIT_DELETE_ADDRESS}/${id}`
  );
  return response?.data;
};
