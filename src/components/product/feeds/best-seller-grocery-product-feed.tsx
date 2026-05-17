import { useEffect, useState, type FC } from 'react';
import ProductsGridBlock from '../products-grid-block';
import { LIMITS } from '@framework/utils/limits';
import { filterOfProductApi } from '../../../api/productApi';

interface ProductFeedProps {
  className?: string;
}

const BestSellerGroceryProductFeed: FC<ProductFeedProps> = ({ className }) => {

  const [isLoading, setIsLoading ] = useState(false);
  const [productData, setProductData] = useState([]);

  const ProductList = () => {
    const payload = {
      sortValue: 'desc',
      sortKey: 'id',
      isLatest: true
    };

    filterOfProductApi(payload)
      .then((response) => {
        const updatedProductData = response?.data?.paginatedResults.map(
          (product) => {
            if (typeof product.priceRange === 'number') {
              return {
                ...product,
                priceRange: product.priceRange.toString(),
              };
            }
            return product;
          }
        );

        setProductData(updatedProductData);
      })
      .catch((err) => {
        setProductData([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    setIsLoading(true);
    ProductList();
  }, []);

  return (
    <ProductsGridBlock
      sectionHeading="text-best-grocery-near-you"
      sectionSubHeading="text-fresh-grocery-items"
      className={className}
      products={productData}
      loading={isLoading}
      limit={LIMITS.BEST_SELLER_GROCERY_PRODUCTS_LIMITS}
      uniqueKey="best-sellers"
    />
  );
};
export default BestSellerGroceryProductFeed;
