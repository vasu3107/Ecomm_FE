//Auth Api
export const LOGIN = '/auth/login';
export const REGISTRATION = '/auth/register';
export const CHANGEPASSWRD = '/auth/resetPassword';
export const SENDOTP = '/auth/sendOtp';
export const VERIFYOTP = '/auth/verifyOtp';
export const FORGETPASSWORD = '/auth/forgotPassword';
export const VIEWPROFILE = '/auth/viewProfile';
export const EDITPROFILE = '/auth/editProfile';

//comman Api
export const COUNTRYLIST = '/address/listOfCountry';
export const STATELIST = '/address/listOfState';
export const CITYLIST = '/address/listOfCity';

//address Api
export const LIST_OF_ADDRESS = '/address/list';
export const ADD_EDIT_DELETE_ADDRESS = '/address';

//cart Api
export const LIST_OF_CART = '/cart/list';
export const CART = '/cart';
export const MERGE_CART = '/cart/mergeCart';
export const AVAILABLE_CART = '/cart/availableCart';

//Review Api
export const REVIEW = 'catalog/product/review';
export const LIST_OF_REVIEW = 'catalog/product/review/list';

//Checkout Api
export const VIEW_SHIPPING_CHARGE = '/order/viewShippingCharge';
export const CHECKOUT = '/order/checkOutOrder';
export const CONTACT_LIST = '/order/contact/list';
export const CONTACT = '/order/contact';
export const PAYMENT = '/customerPayment';
export const LIST_OF_ORDER = 'order/listOfOrder';
export const VIEW_ORDER = 'order/viewOrder';
export const CAPTURE_PAYMENT = '/capturePayment';

//CataLog Api
export const LIST_OF_CUSTOMER_CATEGORY =
  '/catalog/category/listOfCustomerCategory';
export const FILTER_OF_PRODUCT = '/filterOfProduct';
export const LIST_COLOR = '/catalog/product/listColor';
export const LIST_SIZE = '/catalog/product/listSize';
export const SEARCH_PRODUCT = '/searchProduct';
export const VIEW_PRODUCT = '/viewProduct';
export const RELATED_PRODUCT = '/catalog/product/relatedProduct';
export const POPULAR_PRODUCT = '/catalog/product/popularProducts';
export const LIST_OF_CATEGORY = '/catalog/category/customerList';
export const LIST_OF_SUB_CATEGORY =
  '/catalog/subCategory/customerSubCategoryList';
//Cart Api
export const LIST_OF_WISH_LIST = 'cart/wishlist/list';
export const WISH_LIST = 'cart/wishlist';

//Support Api
export const SEARCH_SUPPORT = '/support-query';

//Max Price 
export const MAX_PRICE = '/viewProductPrice';
