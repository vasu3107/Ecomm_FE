import React, { FormEvent, SyntheticEvent, forwardRef, useEffect, useState } from 'react';
import cn from 'classnames';
import SearchBox from '@components/common/search-box';
import SearchProduct from '@components/common/search-product';
import SearchResultLoader from '@components/ui/loaders/search-result-loader';
import useFreezeBodyScroll from '@utils/use-freeze-body-scroll';
import Scrollbar from '@components/ui/scrollbar';
import { useUI } from '@contexts/ui.context';
import { searchProductApi } from 'src/api/productApi';
import { ResponseStatusEnum } from '@utils/enums';
import Alert from '@components/ui/alert';
import { useTranslation } from 'next-i18next';

type Props = {
  className?: string;
  searchId?: string;
  variant?: 'border' | 'fill';
};

type ProductData = {
  id: number,
  product_name: string,
  icon: string
}

const Search = forwardRef<HTMLDivElement, Props>(
  (
    {
      className = 'md:w-[730px] 2xl:w-[800px]',
      searchId = 'search',
      variant = 'border',
    },
    ref
  ) => {
    const {
      displayMobileSearch,
      closeMobileSearch,
      displaySearch,
      closeSearch,
    } = useUI();
    const { t } = useTranslation('common');
    const [searchText, setSearchText] = useState('');
    const [inputFocus, setInputFocus] = useState<boolean>(false);
    const [searchData, setSearchData] = useState<ProductData[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const searchProduct = (text: string) => {
      const payload = {
        productName: text
      }
      searchProductApi(payload).then((response) => {
        if (response?.statusCode && ResponseStatusEnum.SUCCESS.includes(response?.statusCode)) {
          setSearchData(response?.data);
        }
      }).catch((err) => {
        setSearchData(null)
      }).finally(() => {
        setIsLoading(false)
      })
    }

    useEffect(() => {
      if (searchText.length > 2) {
        setIsLoading(true);
        setSearchData(null);
        searchProduct(searchText);
      }
    }, [searchText]);

    useFreezeBodyScroll(
      inputFocus === true || displaySearch || displayMobileSearch
    );
    function handleSearch(e: SyntheticEvent) {
      e.preventDefault();
    }
    function handleAutoSearch(e: FormEvent<HTMLInputElement>) {
      e.preventDefault()
      setSearchText(e.currentTarget.value);
    }
    function clear() {
      setSearchText('');
      setSearchData(null);
      setInputFocus(false);
      closeMobileSearch();
      closeSearch();
    }
    function enableInputFocus() {
      setInputFocus(true);
    }
    const isSearchData = searchData ? searchData?.map((item, index) => (
      <div
        key={`search-result-key-${index}`}
        className="py-2.5 ltr:pl-5 rtl:pr-5 ltr:pr-10 rtl:pl-10 scroll-snap-align-start transition-colors duration-200 hover:bg-fill-base"
        onClick={clear}
      >
        <SearchProduct item={item} key={index} />
      </div>
    )) : (
      <div className="col-span-full">
        <Alert message={t("text-no-record-found")} />
      </div>
    );
    
    return (
      <div
        ref={ref}
        className={cn(
          'w-full transition-all duration-200 ease-in-out',
          className
        )}
      >
        <div
          className={cn(
            'overlay cursor-pointer invisible w-full h-full opacity-0 flex top-0 ltr:left-0 rtl:right-0 transition-all duration-300 fixed',
            {
              open: displayMobileSearch,
              'input-focus-overlay-open': inputFocus === true,
              'open-search-overlay': displaySearch,
            }
          )}
          onClick={() => clear()}
        />

        <div className="relative z-30 flex flex-col justify-center w-full shrink-0">
          <div className="flex flex-col w-full mx-auto">
            <SearchBox
              searchId={searchId}
              name="search"
              value={searchText}
              onSubmit={handleSearch}
              onChange={handleAutoSearch}
              onClear={clear}
              onFocus={() => enableInputFocus()}
              variant={variant}
            />
          </div>

          {searchText && (
            <div className="w-full absolute top-[56px] ltr:left-0 rtl:right-0 py-2.5 bg-brand-light rounded-md flex flex-col overflow-hidden shadow-dropDown z-30">
              <Scrollbar className="os-host-flexbox">
                <div className="w-full h-[380px]">
                  {isLoading
                    ? Array.from({ length: 10 }).map((_, idx) => (
                      <div
                        key={`search-result-loader-key-${idx+1}`}
                        className="py-2.5 ltr:pl-5 rtl:pr-5 ltr:pr-10 rtl:pl-10 scroll-snap-align-start"
                      >
                        <SearchResultLoader
                          key={idx}
                          uniqueKey={`top-search-${idx}`}
                        />
                      </div>
                    ))
                    : isSearchData }
                </div>
              </Scrollbar>
            </div>
          )}
        </div>
      </div>
    );
  }
);

Search.displayName = 'Search';
export default Search;
