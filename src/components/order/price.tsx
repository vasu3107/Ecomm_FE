export const TotalPrice: React.FC<{ items?: any }> = ({ items }) => {
  return <span className="total_price">A${items}</span>;
};

export const DiscountPrice = (discount: any) => {
  return <>-{discount}</>;
};

export const DeliveryFee = (delivery: any) => {;
  return <>{delivery}</>;
};

export const SubTotalPrice: React.FC<{ items?: any }> = ({ items }) => {
  return <>A${items}</>;
};
