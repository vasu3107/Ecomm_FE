import { FormEvent, useEffect, useState } from 'react';
import { CheckBox } from '@components/ui/form/checkbox';
import { IoIosArrowUp, IoIosArrowDown } from 'react-icons/io';
import { Disclosure } from '@headlessui/react';
import { useTranslation } from 'next-i18next';
import Heading from '@components/ui/heading';
import { ProductFilter } from 'src/pages/search';
import { listOfColorApi, listOfSizeApi } from 'src/api/productApi';
import CategoryListCardLoader from '@components/ui/loaders/category-list-card-loader';

interface props {
  productFilter?: ProductFilter,
  setProductFilter?: Function
  title: string
  filterOfProduct?: Function | null
}
interface filterData {
  id: number,
  name: string
}
export const CommonFilter = ({ setProductFilter, productFilter, title, filterOfProduct }: props) => {
  const { t } = useTranslation('common');
  const isColor = title === 'color';
  const data = isColor ? productFilter?.color : productFilter?.size
  const [formState, setFormState] = useState<string[]>(data ?? []);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [commonFilterData, setCommonFilterData] = useState<filterData[]>([]);

  const filterApi = () => {
    setIsLoading(true)
    if (isColor) {
      listOfColorApi().then((res) => {
        setCommonFilterData(res?.data?.map((item: { id: number, color_name: string }) => {
          return {
            id: item?.id,
            name: item?.color_name,
          }
        }));
        setIsLoading(false)
      }).catch((err) => {
        setIsLoading(false)
      });
    } else {
      listOfSizeApi().then((res) => {
        setCommonFilterData(res?.data?.map((item: { id: number, size: string }) => {
          return {
            id: item?.id,
            name: item?.size,
          }
        }));
        setIsLoading(false)
      }).catch((err) => {
        setIsLoading(false)
      });
    }
  }

  useEffect(() => {
    filterApi();
  }, [])

  useEffect(() => {
    setFormState(data ?? []);
  }, [data]);

  function handleItemClick(e: FormEvent<HTMLInputElement>): void {
    const { value } = e.currentTarget;
    let currentFormState = formState.includes(value)
      ? formState.filter((i) => i !== value)
      : [...formState, value];
    setFormState(currentFormState);
    if (setProductFilter) {
      if (isColor) {
        setProductFilter({ ...productFilter, color: currentFormState });
        if (filterOfProduct) filterOfProduct({ ...productFilter, color: currentFormState });
      } else {
        setProductFilter({ ...productFilter, size: currentFormState });
        if (filterOfProduct) filterOfProduct({ ...productFilter, size: currentFormState });
      }
    }
  }


  const filteredItems = commonFilterData?.filter((item: any) =>
    item?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="hidden xl:block">
        <div className="w-72 mt-8 px-2">
          <CategoryListCardLoader uniqueKey="category-list-card-loader" />
        </div>
      </div>
    );
  }
  return (
    <div className="block mt-0 mb-0 filter-block">
      <Heading className="mb-2 -mt-1">{t(`text-${title}`)}</Heading>
      <div className="flex flex-col p-5 border rounded-md border-border-base">
        <input
          type="text"
          placeholder={t(`text-search-${title}`)}
          className="mb-4 px-2 py-1 border rounded-md border-gray-300 focus:outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="overflow-y-auto max-h-96">
          {filteredItems?.slice(0, 3)?.map((item: any) => (
            <CheckBox
              key={`${item.name}-key-${item.id}`}
              label={item.name}
              name={item.name.toLowerCase()}
              checked={formState.includes(item.name)}
              value={item.name}
              onChange={handleItemClick}
            />
          ))}

          {filteredItems!?.length > 3 && (
            <div className="w-full">
              <Disclosure>
                {({ open }) => (
                  <>
                    <Disclosure.Panel className="pt-4 pb-2">
                      {filteredItems?.slice(3, commonFilterData.length)?.map((item: any) => (
                        <CheckBox
                          key={`${item.name}-key-${item.id}`}
                          label={item.name}
                          name={item.name.toLowerCase()}
                          checked={formState.includes(item.name)}
                          value={item.name}
                          onChange={handleItemClick}
                        />
                      ))}
                    </Disclosure.Panel>
                    <Disclosure.Button className="flex justify-center items-center w-full px-4 pt-3.5 pb-1 text-sm font-medium text-center text-brand focus:outline-none">
                      {open ? (
                        <>
                          <span className="inline-block ltr:pr-1 rtl:pl-1">
                            {t('text-see-less')}
                          </span>
                          <IoIosArrowUp className="text-brand-dark text-opacity-60 text-15px" />
                        </>
                      ) : (
                        <>
                          <span className="inline-block ltr:pr-1 rtl:pl-1">
                            {t('text-see-more')}
                          </span>
                          <IoIosArrowDown className="text-brand-dark text-opacity-60 text-15px" />
                        </>
                      )}
                    </Disclosure.Button>
                  </>
                )}
              </Disclosure>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
