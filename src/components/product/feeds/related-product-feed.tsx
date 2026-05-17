import ProductsCarousel, { data } from '@components/product/products-carousel';
import { LIMITS } from '@framework/utils/limits';
import { useEffect, useState } from 'react';
import { listOfRelatedProduct } from 'src/api/productApi';

interface RelatedProductsProps {
  carouselBreakpoint?: {} | any;
  className?: string;
  uniqueKey?: string;
  subCategoryId: number;
  productId: number;
}

const RelatedProductFeed: React.FC<RelatedProductsProps> = ({
  carouselBreakpoint,
  className,
  uniqueKey = 'related-product-popup',
  subCategoryId,
  productId,
}) => {
  const [data, setData] = useState<data[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const reletedProductApi = (id: number, productId: number) => {
    listOfRelatedProduct({ productId: productId, subCategoryId: id })
      .then((response) => {
        setData(response.data);
      })
      .catch((err) => {
        setData(null);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (subCategoryId && productId) {
      setIsLoading(true);
      reletedProductApi(subCategoryId, productId);
    }
  }, [subCategoryId, productId]);

  if (!data) {
    return null;
  }
  return (
    <ProductsCarousel
      sectionHeading="text-related-products"
      categorySlug="/search"
      className={className}
      products={data}
      loading={isLoading}
      limit={LIMITS.RELATED_PRODUCTS_LIMITS}
      uniqueKey={uniqueKey}
      carouselBreakpoint={carouselBreakpoint}
    />
  );
};

export default RelatedProductFeed;
