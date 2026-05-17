import { Drawer } from '@components/common/drawer/drawer';
import FilterIcon from '@components/icons/filter-icon';
import { useUI } from '@contexts/ui.context';
import FilterSidebar from '@components/search/filter-sidebar';
import ListBox from '@components/ui/filter-list-box';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { getDirection } from '@utils/get-direction';
import { PaginatedResults, ProductFilter } from 'src/pages/search';
interface Props {
  productFilter?: ProductFilter,
  productGridData?: PaginatedResults | null,
  setProductFilter?: Function,
  filterOfProduct?: Function,
  isLoading?: boolean
}
const SearchTopBar = ({ productFilter, productGridData, setProductFilter, filterOfProduct, isLoading }: Props) => {
  const { openFilter, displayFilter, closeFilter } = useUI();
  const { t } = useTranslation('common');
  const { locale } = useRouter();
  const dir = getDirection(locale);
  const contentWrapperCSS = dir === 'ltr' ? { left: 0 } : { right: 0 };
  return (
    <div className="flex items-center justify-between mb-6">
      <button
        className="flex items-center px-4 py-2 text-sm font-semibold transition duration-200 ease-in-out border rounded-md lg:hidden text-brand-dark border-border-base focus:outline-none hover:border-brand hover:text-brand"
        onClick={openFilter}
      >
        <FilterIcon />
        <span className="ltr:pl-2.5 rtl:pr-2.5">{t('text-filters')}</span>
      </button>
      <div className="flex items-center justify-end w-full lg:justify-between">
        <div className="shrink-0 text-brand-dark font-medium text-15px leading-4 md:ltr:mr-6 md:rtl:ml-6 hidden lg:block mt-0.5">
          {productGridData?.totalRecords ?? 0} {t('text-items-found')}
        </div>
        <ListBox
          options={[
            { name: 'text-lowest-price', value: 'lowestPrice' },
            { name: 'text-highest-price', value: 'highestPrice' },
          ]}
          productFilter={productFilter}
          setProductFilter={setProductFilter}
          filterOfProduct={filterOfProduct}
        />
      </div>
      <Drawer
        placement={dir === 'rtl' ? 'right' : 'left'}
        open={displayFilter}
        onClose={closeFilter}
        handler={false}
        showMask={true}
        level={null}
        contentWrapperStyle={contentWrapperCSS}
      >
        <FilterSidebar productFilter={productFilter} setProductFilter={setProductFilter} productGridData={productGridData} filterOfProduct={filterOfProduct ?? null} isLoading={isLoading} />
      </Drawer>
    </div>
  );
};

export default SearchTopBar;
