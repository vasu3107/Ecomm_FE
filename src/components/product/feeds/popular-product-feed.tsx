import { useEffect, useState, type FC } from 'react';
import ProductsGridBlock from '@components/product/products-grid-block';
import { LIMITS } from '@framework/utils/limits';
import { listOfPopularProductApi } from '../../../api/productApi';
interface ProductFeedProps {
  className?: string;
}
interface Product {
  product_id: any;
  productId: number,
  productName: string,
  mrp: string,
  discount: number,
  image: string,
  minPrice: number,
  maxPrice: number,
  productVariantId: number,
  productCode: string,
  discountRate: number,
}
const PopularProductFeed: FC<ProductFeedProps> = ({ className }) => {
  const limit = LIMITS.POPULAR_PRODUCTS_LIMITS;
  const [isLoading, setIsLoading] = useState(false);
  const [productData, setProductData] = useState([]);

  const PopularProduct = () => {
    listOfPopularProductApi().then((response) => {
      const transformedProducts = response?.data?.map((product: Product) => ({
        id: product.product_id,
        productName: product.productName,
        productCode: product.productCode,
        productMRP: product.mrp,
        productVariantId: product.productVariantId,
        discountPrice:
          parseInt(product.mrp) -
          parseInt(product.mrp) * (product.discount / 100),
        productImage: product.image,
        is_product_variant: true,
        priceRange: `${product.minPrice}-${product.maxPrice}`,
        discountRate: product?.discountRate
      }));

      setProductData(transformedProducts);
    }).catch((err) => {
      setProductData([]);
    }).finally(() => {
      setIsLoading(false);
    });
  };

  useEffect(() => {
    setIsLoading(true);
    PopularProduct();
  }, []);

  return (
    <ProductsGridBlock
      sectionHeading="text-popular-product"
      sectionSubHeading="text-fresh-grocery-items"
      className={className}
      products={productData}
      loading={isLoading}
      limit={limit}
      uniqueKey="popular-product"
    />
  );
};

export default PopularProductFeed;
