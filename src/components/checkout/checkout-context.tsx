import React, { createContext, useContext, useState } from 'react';

interface FormData {
  address_line_1?: string;
  address_line_2?: string;
  zip_code?: string;
  province_id?: number;
  province_name?: number;
  city?: string;
  city_name?: string;
}

interface CartResponse {
  id: number;
  variantId: number;
  cartLineItemId: number;
  productName: string;
  productId: number;
  productImage: string;
  variantPrice: number;
  mrp: number;
  quantity: number;
  subTotal: number;
  variantSize: string;
}
interface CartList {
  listCart: CartResponse;
  total: number;
}

interface LoadingContextProps {
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  contextDeliveryType: boolean;
  setContextDeliveryType: React.Dispatch<React.SetStateAction<boolean>>;
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
  userId: number;
  setUserId: React.Dispatch<React.SetStateAction<number>>;
  contextCartToken: string;
  setContextCartToken: React.Dispatch<React.SetStateAction<string>>;
  cartList: CartList | null;
  setCartList: React.Dispatch<React.SetStateAction<CartList | null>>;
  maxFilterPrice: any;
  setMaxFilterPrice: React.Dispatch<React.SetStateAction<any>>;
  isRender: number;
  setIsRender: React.Dispatch<React.SetStateAction<number>>;
}

const LoadingContext = createContext<LoadingContextProps | undefined>(
  undefined
);

export const CheckoutProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [contextDeliveryType, setContextDeliveryType] = useState<boolean>(true);
  const [formData, setFormData] = useState<FormData>({});
  const [count, setCount] = useState<number>(0);
  const [userId, setUserId] = useState<number>(0);
  const [contextCartToken, setContextCartToken] = useState<string>('');
  const [cartList, setCartList] = useState<CartList | null>(null);
  const [maxFilterPrice, setMaxFilterPrice] = useState<any>();
  const [isRender, setIsRender] = useState<any>(0);

  return (
    <LoadingContext.Provider
      value={{
        isLoading,
        setIsLoading,
        contextDeliveryType,
        setContextDeliveryType,
        formData,
        setFormData,
        count,
        setCount,
        userId,
        setUserId,
        contextCartToken,
        setContextCartToken,
        cartList,
        setCartList,
        maxFilterPrice,
        setMaxFilterPrice,
        isRender,
        setIsRender,
      }}
    >
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a CheckoutProvider');
  }
  return context;
};
