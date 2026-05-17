export const setToken = (token: string) => {
  sessionStorage.setItem('token', token);
};

export const getToken = () => {
  if (typeof window !== 'undefined') {
    const authToken = sessionStorage.getItem('token');
    return authToken;
  }
  return null;
};

export const setCartToken = (token: string) => {
  sessionStorage.setItem('CartToken', token);
};

export const getCartToken = () => {
  if (typeof window !== 'undefined') {
    const cartToken = sessionStorage.getItem('CartToken');
    return cartToken;
  }
  return null;
};

export const setRole = (role: string) => {
  sessionStorage.setItem('role', role);
};

export const getRole = () => {
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem('role');
  }
  return null;
};

export const setName = (role: string) => {
  sessionStorage.setItem('name', role);
};

export const getName = () => {
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem('name');
  }
  return null;
};

export const setId = (id: string) => {
  sessionStorage.setItem('id', id);
};

export const getId = () => {
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem('id');
  }
  return null;
};

export const setProductName = (name: string) => {
  sessionStorage.setItem('productname', name);
};

export const getProductName = () => {
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem('productname');
  }
  return null;
};

export const dash = () => {
  return '-';
};

