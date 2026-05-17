import { IoClose } from 'react-icons/io5';
import { ProductFilter } from 'src/pages/search';
import { useLoading } from '@components/checkout/checkout-context';
interface Props {
  productFilter?: ProductFilter | null;
  setProductFilter?: Function;
  filterOfProduct?: Function | null;
}

type FilterType = 'categoryName' | 'subCategoryName' | 'color' | 'size';

export const FilteredItem = ({ productFilter, setProductFilter, filterOfProduct }: Props) => {

  let { maxFilterPrice } = useLoading();

  function handleClose(item: string, filterType: FilterType) {
    const updatedFilter = productFilter?.[filterType].filter(
      (filter: string) => filter !== item
    );
    if (setProductFilter) setProductFilter({ ...productFilter, [filterType]: updatedFilter });
    if (filterOfProduct) filterOfProduct({ ...productFilter, [filterType]: updatedFilter });
  }

  function handlePriceFilterClose() {
    if (setProductFilter) setProductFilter({ ...productFilter, minPrice: 0, maxPrice: maxFilterPrice });
    if (filterOfProduct) filterOfProduct({ ...productFilter, minPrice: 0, maxPrice: maxFilterPrice });
  }

  function renderFilterItems(items: string[], filterType: FilterType) {
    return items?.map((item, idx) => (
      <div
        key={idx}
        className="text-center group flex shrink-0 m-1 items-center border border-border-base rounded-lg text-13px px-2.5 py-1.5 capitalize text-brand-dark cursor-pointer transition duration-200 ease-in-out hover:border-brand"
        onClick={() => handleClose(item, filterType)}
      >
        {item}
        <IoClose className="text-sm text-body ltr:ml-2 rtl:mr-2 shrink-0 ltr:-mr-0.5 rtl:-ml-0.5 mt-0.5 transition duration-200 ease-in-out group-hover:text-heading" />
      </div>
    ));
  }

  const range = `${productFilter?.minPrice}-${productFilter?.maxPrice ?? maxFilterPrice}`;

  return (
    <div className="flex flex-wrap -m-1">
      {productFilter?.categoryName && renderFilterItems(productFilter.categoryName, 'categoryName')}
      {productFilter?.subCategoryName && renderFilterItems(productFilter.subCategoryName, 'subCategoryName')}
      {productFilter?.color && renderFilterItems(productFilter.color, 'color')}
      {productFilter?.size && renderFilterItems(productFilter.size, 'size')}
      {range !== '0-100' && (
        <div
          className="text-center group flex shrink-0 m-1 items-center border border-border-base rounded-lg text-13px px-2.5 py-1.5 capitalize text-brand-dark cursor-pointer transition duration-200 ease-in-out hover:border-brand"
          onClick={handlePriceFilterClose}
        >
          {range}
          <IoClose className="text-sm text-body ltr:ml-2 rtl:mr-2 shrink-0 ltr:-mr-0.5 rtl:-ml-0.5 mt-0.5 transition duration-200 ease-in-out group-hover:text-heading" />
        </div>
      )}
    </div>
  );
};