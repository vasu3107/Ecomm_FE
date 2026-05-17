import { setToken } from '@utils/auth-check';
import { CHANGEPASSWRD, EDITPROFILE, FORGETPASSWORD, LOGIN, REGISTRATION, SENDOTP, VERIFYOTP, VIEWPROFILE } from './apiRoutes';
import { nonAuthData ,authData } from './baseUrl';

export const loginApi = async (data: {}) => {
  const response = await nonAuthData.post(LOGIN, data);
  return response?.data;
};

export const registrationApi = async (data: {}) => {
  const response = await nonAuthData.post(REGISTRATION, data);
  return response?.data;
};

export const changePasswordApi = async (data: {}) => {
  const response = await authData.post(CHANGEPASSWRD, data);
  return response?.data;
};

export const sendOtpApi = async (data: {}) => {
  const response = await nonAuthData.post(SENDOTP, data);
  return response?.data;
};

export const verifyOtpApi = async (data: {}) => {
  const response = await nonAuthData.post(VERIFYOTP, data);
  return response?.data;
};

export const forgetPasswordApi = async (data: {}) => {
  const response = await nonAuthData.post(FORGETPASSWORD, data);
  return response?.data;
};

export const viewProfileApi = async () => {
  const response = await authData.get(VIEWPROFILE);
  return response?.data;
};

export const editProfileApi = async (data:{} ) => {
  const response = await authData.put(EDITPROFILE, data);
  return response?.data;
};

