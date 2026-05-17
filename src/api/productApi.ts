import { FILTER_OF_PRODUCT, LIST_COLOR, LIST_OF_CATEGORY, LIST_OF_CUSTOMER_CATEGORY, LIST_OF_SUB_CATEGORY, LIST_OF_WISH_LIST, LIST_SIZE, MAX_PRICE, POPULAR_PRODUCT, RELATED_PRODUCT, SEARCH_PRODUCT, VIEW_PRODUCT, WISH_LIST } from "./apiRoutes";
import { cartDataService, authSearchData, authCatalogDataService, nonAuthSearchData, authWishlistService } from "./baseUrl";



export const listOfCustomerCategory = async () => {
  const response = await authCatalogDataService.get(LIST_OF_CUSTOMER_CATEGORY);
  return response?.data;
};

export const listOfRelatedProduct = async (data:object) => {
  const response = await authCatalogDataService.post(`${RELATED_PRODUCT}`, data);
  return response?.data;
};

export const filterOfProductApi = async (data: {}) => {
  const response = await nonAuthSearchData.post(FILTER_OF_PRODUCT, data);
  return response?.data;
}

export const searchProductApi = async (data: {}) => {
  const response = await nonAuthSearchData.post(SEARCH_PRODUCT, data);
  return response?.data;
}

export const viewProductApi = async (id:number) => {
  const response = await nonAuthSearchData.get(`${VIEW_PRODUCT}/${id}`);
  return response?.data;
}

export const listOfColorApi = async () => {
  const response = await authCatalogDataService.get(LIST_COLOR);
  return response?.data;
}

export const listOfSizeApi = async () => {
  const response = await authCatalogDataService.get(LIST_SIZE);
  return response?.data;
}

export const wishListApi = async (data: {}) => {
  const response = await authWishlistService.post(LIST_OF_WISH_LIST, data);
  return response?.data;
}

export const addToWishListApi = async (data: {}) => {
  const response = await authWishlistService.post(WISH_LIST, data);
  return response?.data;
}

export const removeWishlistApi = async (id:number) => {
  const response = await authWishlistService.delete(`${WISH_LIST}/${id}`);
  return response?.data;
}

export const listOfPopularProductApi  = async () => {
  const response = await authCatalogDataService.get(POPULAR_PRODUCT);
  return response?.data;
};

export const listOfCategoryApi  = async () => {
  const response = await authCatalogDataService.get(LIST_OF_CATEGORY);
  return response?.data;
};

export const listOfSubCategoryApi  = async () => {
  const response = await authCatalogDataService.get(LIST_OF_SUB_CATEGORY);
  return response?.data;
};

export const maxPriceApi  = async () => {
  const response = await nonAuthSearchData.get(MAX_PRICE);
  return response?.data;
};