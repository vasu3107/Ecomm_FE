import WishlistProductCard from '@components/product/wishlist-product-card';
import { useState, type FC, useEffect } from 'react';
import Alert from '@components/ui/alert';
import cn from 'classnames';
import { wishListApi } from 'src/api/productApi';
import { useTranslation } from 'next-i18next';
import Pagination from '@components/ui/pagination';
import { GrNext, GrPrevious } from 'react-icons/gr';
import ComponentLoader from '@components/ui/loaders/component-loader';
interface ProductWishlistProps {
  element?: any;
  className?: string;
}
export interface wishListData {
  id: number;
  customerName: string;
  productId: number;
  productName: string;
  productDescription: string;
  price: string;
  productImage: string;
}

const ProductWishlistGrid: FC<ProductWishlistProps> = ({
  element,
  className = '',
}) => {
  const { t } = useTranslation('common');

  const [wishListData, setWishListData] = useState<wishListData[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  let [filterData, setDataValue] = useState();

  const wishList = () => {
    setIsLoading(true);
    let payload = {};
    setWishListData(null);
    wishListApi(payload)
      .then((res) => {
        setWishListData(res.data);
      })
      .catch((err) => {
        setWishListData(null);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    const newData = wishListData?.slice(0, countPerPage);
    setDataValue(newData);
  }, [wishListData]);

  useEffect(() => {
    wishList();
  }, []);

  if (!isLoading && !wishListData) {
    return (
      <div className="col-span-full ">
        <Alert message={t('text-no-record-found')} />
      </div>
    );
  }

  const countPerPage = 10;

  const updatePage = (p: any) => {
    setCurrentPage(p);
    const to = countPerPage * p;
    const from = to - countPerPage;
    setDataValue(wishListData?.slice(from, to));
  };


  return (
    <div className={cn(className)}>
      {isLoading && <ComponentLoader />}
      <>
        {filterData?.map((product: any) => (
          <div
            className="flex flex-col border-b border-border-base py-4"
            key={`product--key${product.id}`}
          >
            <WishlistProductCard
              key={`product--key${product.id}`}
              product={product}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
              wishList={wishList}
            />
          </div>
        ))}
        <div className="mt-5 ltr:text-right rtl:text-left">
          <Pagination
            current={currentPage}
            onChange={updatePage}
            pageSize={countPerPage}
            total={wishListData?.length}
            prevIcon={<GrPrevious size={12} style={{ color: '#090B17' }} />}
            nextIcon={<GrNext size={12} style={{ color: '#090B17' }} />}
            className="order-table-pagination"
          />
        </div>
      </>
    </div>
  );
};
export default ProductWishlistGrid;
