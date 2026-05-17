import { LIST_OF_REVIEW, REVIEW } from './apiRoutes';
import { authCatalogDataService } from './baseUrl';

export const addReviewApi = async (data: {}) => {
  const response = await authCatalogDataService.post(REVIEW, data);
  return response?.data;
};

export const listOfReviewApi = async (data: {}) => {
  const response = await authCatalogDataService.post(LIST_OF_REVIEW, data);
  return response?.data;
};

export const editReviewApi = async (id :number ,data: {}) => {
  const response = await authCatalogDataService.put(`${REVIEW}/${id}`, data);
  return response?.data;
};  