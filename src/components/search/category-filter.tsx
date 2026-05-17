import { useTranslation } from 'next-i18next';
import Heading from '@components/ui/heading';
import CategoryFilterMenu from '@components/search/category-filter-menu';
import Scrollbar from '@components/ui/scrollbar';
import CategoryListCardLoader from '@components/ui/loaders/category-list-card-loader';
import { listOfCustomerCategory } from 'src/api/productApi';
import { useEffect, useState } from 'react';
import { ProductFilter } from 'src/pages/search';
interface props{
  productFilter?:ProductFilter|null,
  setProductFilter?:Function,
  filterOfProduct?:Function|null
}
interface resSubCategories{
    subCategoryId: number,
    subCategory_name: string,
    images:string| null
}
interface resCategoryData{
 
    categoryId: number,
    categoryName: string,
    categoryImage:string| null,
    subCategories: resSubCategories[]
 
}
interface subCategories{
    id: number,
    name: string,
}
interface CategoryData{
    id: number,
    name: string,
    image: string| null,
    children?: subCategories[]
  
}

export const CategoryFilter = ({productFilter,setProductFilter,filterOfProduct }:props) => {
  const { t } = useTranslation('common');

const [isLoading,setIsLoading] = useState(false);
const [filterCategoryData, setFilterCategoryData] = useState<CategoryData[]>([]);
useEffect(() => {
  setIsLoading(true)
  listOfCustomerCategory().then((res)=>{
       
    const data = res?.data?.map((item:resCategoryData) => ({
      id: item?.categoryId,
      name: item?.categoryName,
      image: item?.categoryImage,
      children: item?.subCategories?.map(subItem => ({
          id: subItem?.subCategoryId,
          name: subItem?.subCategory_name
      }))
  }));
  
        setFilterCategoryData(data);
  }).catch((err)=>{
   
  }).finally(()=>{
    setIsLoading(false)
  })
 
}, [])


  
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
      <Heading className="mb-2 -mt-1">{t("text-categorys")}</Heading>
      <div className=" overflow-hidden rounded border border-border-base">
        <Scrollbar className="w-full category-filter-scrollbar">
          {filterCategoryData?.length ? (
            <CategoryFilterMenu items={filterCategoryData}  productFilter={productFilter} setProductFilter={setProductFilter} filterOfProduct={filterOfProduct} />
          ) : (
            <div className="min-h-full pt-6 pb-8 px-9 lg:p-8">
              {t('text-no-results-found')}
            </div>
          )}
        </Scrollbar>
      </div>
    </div>
  );
};
