import { useState, type FC, useEffect } from 'react';
import { useTranslation } from 'next-i18next';
import ProductCard from '@components/product/product-cards/product-card';
import ProductCardLoader from '@components/ui/loaders/product-card-loader';
import cn from 'classnames';
import { PaginatedResults, ProductData, ProductFilter } from 'src/pages/search';
import Button from '@components/ui/button';
import { filterOfProductApi } from 'src/api/productApi';
import Alert from '@components/ui/alert';

interface ProductGridProps {
  productGridData?: PaginatedResults | null;
  className?: string;
  isLoading?: boolean;
  productFilter: ProductFilter,
  setProductFilter: Function,
  filterApiPayload: Function
}

export const ProductGrid: FC<ProductGridProps> = ({ filterApiPayload, productGridData, productFilter, setProductFilter, isLoading, className = '' }: ProductGridProps) => {
  const { t } = useTranslation('common');
  const [productData, setProductData] = useState<ProductData[] | null>(null)
  const [isLoadMore, setIsLoadMore] = useState(false)
  const [pageNumber, setPageNumber] = useState<number>(0)
  const [totalPages, setTotalPages] = useState<number>(0)

  useEffect(() => {
    setProductData(null);

    const updatedProductData = productGridData?.paginatedResults.map(
      (product: any) => {
        if (typeof product.priceRange === 'number') {
          return {
            ...product,
            priceRange: product.priceRange.toString(),
          };
        }
        return product;
      }
    );

    setProductData(updatedProductData ?? null)
    setPageNumber(productGridData?.currentPage ?? 0)
    setTotalPages(productGridData?.totalPages ?? 0)
  }, [productGridData])

  const fetchNextPage = () => {
    setIsLoadMore(true);
    let payload = filterApiPayload(productFilter)
    payload.pageNumber = pageNumber + 1;

    filterOfProductApi(payload).then((res) => {
      if (productData) {
        setProductData([...productData, ...res.data.paginatedResults])
      } else {
        setProductData(res.data?.paginatedResults)
      }
      setPageNumber(res.data.currentPage);
      setTotalPages(res.data.totalPages);
    }).catch((err) => {
      setProductData(null);
    }).finally(() => {
      setIsLoadMore(false)
    })
  }

  const hasNextPage = pageNumber !== totalPages

  return (
    <>
      <div
        className={cn(
          'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6 gap-3 md:gap-4 2xl:gap-5',
          className
        )}
      >
        {isLoading ? (
          <>
            {Array.from({ length: 20 }).map((_, idx) => {
              return (<ProductCardLoader
                key={`product--key-${idx + 1}`}
                uniqueKey={`product--key-${idx + 1}`}
              />
              )
            }
            )}
          </>
        ) : productData ? (
          <>
            {
              productData?.map((product: ProductData) => {
                return <ProductCard
                  key={`product--key-${product.id}`}
                  product={product}
                />
              })
            }
          </>
        ) : (
          <div className="col-span-full">
            <Alert message={t("text-no-record-found")} />
          </div>
        )}

      </div>
      {hasNextPage && (
        <div className="text-center pt-8 xl:pt-10">
          <Button
            loading={isLoadMore}
            disabled={isLoadMore}
            onClick={() => fetchNextPage()}
          >
            {t('button-load-more')}
          </Button>
        </div>
      )}
    </>
  );
};
