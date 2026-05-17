import { CategoryFilter } from './category-filter';
import { FilteredItem } from './filtered-item';
import { useTranslation } from 'next-i18next';
import Heading from '@components/ui/heading';
import { PriceFilter } from './price-filter';
import { CommonFilter } from './common-filter';
import Button from '@components/ui/button';
import { ProductFilter, initialProductFilter } from 'src/pages/search';
import { isEqual, isEqualWith } from 'lodash';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useLoading } from '@components/checkout/checkout-context';

interface Props {
  productFilter?: ProductFilter;
  setProductFilter?: Function;
  filterOfProduct?: Function | null;
  isLoading?: boolean;
}
export const ShopFilters = ({
  productFilter,
  setProductFilter,
  filterOfProduct,
  isLoading,
}: Props) => {
  function customizer(objValue: [], otherValue: [], key: any) {
    const excludedFields = ['sortBy', 'pageSize', 'pageNumber', 'sortKey'];
    if (excludedFields.includes(key)) {
      return true;
    }
    return undefined;
  }
  const { t } = useTranslation('common');
  const router = useRouter();
  const { isRender } = useLoading();
  const handleClearFilters = () => {
    if (productFilter) {
      const { categoryName } = productFilter;
      const newFilter = {
        ...initialProductFilter,
        categoryName,
      };
      if (filterOfProduct) filterOfProduct(newFilter);
      if (setProductFilter) setProductFilter(newFilter);
    }
  };

  useEffect(() => {
    handleClearFilters();
  }, [isRender]);

  return (
    <div className="space-y-10">
      {!isEqualWith(productFilter, initialProductFilter, customizer) && (
        <div className="block -mb-3">
          <div className="flex items-center justify-between mb-4 -mt-1">
            <Heading>{t('text-filters')}</Heading>
            <button
              className="flex-shrink transition duration-150 ease-in text-13px focus:outline-none hover:text-brand-dark"
              aria-label={t('text-clear-all')}
              onClick={handleClearFilters}
            >
              {t('text-clear-all')}
            </button>
          </div>
          <FilteredItem
            productFilter={productFilter}
            setProductFilter={setProductFilter}
            filterOfProduct={filterOfProduct}
          />
        </div>
      )}

      <CategoryFilter
        productFilter={productFilter}
        setProductFilter={setProductFilter}
        filterOfProduct={filterOfProduct}
      />
      <PriceFilter
        productFilter={productFilter}
        setProductFilter={setProductFilter}
        filterOfProduct={filterOfProduct}
      />
      <CommonFilter
        title="color"
        productFilter={productFilter}
        setProductFilter={setProductFilter}
        filterOfProduct={filterOfProduct}
      />
      <CommonFilter
        title="size"
        productFilter={productFilter}
        setProductFilter={setProductFilter}
        filterOfProduct={filterOfProduct}
      />
    </div>
  );
};
