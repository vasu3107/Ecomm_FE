import Container from '@components/ui/container';
import Layout from '@components/layout/layout';
import { ShopFilters } from '@components/search/filters';
import { ProductGrid } from '@components/product/product-grid';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import DownloadApps from '@components/common/download-apps';
import { GetStaticProps } from 'next';
import { Element } from 'react-scroll';
import SearchTopBar from '@components/search/search-top-bar';
import Divider from '@components/ui/divider';
import Seo from '@components/seo/seo';
import { QueryClient } from 'react-query';
import { dehydrate } from 'react-query/hydration';
import { useEffect, useState } from 'react';
import { filterOfProductApi } from 'src/api/productApi';
import { isEqual, isEqualWith } from 'lodash';
import { useRouter } from 'next/router';

let maxPrice: string | null = '0';
if (typeof window !== 'undefined') {
  maxPrice = sessionStorage.getItem('MaxPriceFilter');
}
export interface ProductFilter {
  productName: string;
  categoryName: string[];
  subCategoryName: string[];
  minPrice: number;
  maxPrice: number;
  size: string[];
  color: string[];
  sortBy: string;
  sortValue: string;
  sortKey: string;
  pageNumber: number;
  pageSize: number;
}
export const initialProductFilter = {
  productName: '',
  categoryName: [],
  subCategoryName: [],
  minPrice: 0,
  maxPrice: maxPrice,
  size: [],
  color: [],
  sortBy: 'lowestPrice',
  sortValue: '',
  sortKey: '',
  pageNumber: 1,
  pageSize: 18
}
export interface ProductData {
  id: number;
  productName: string;
  productMRP: string;
  discountPrice: number;
  priceRange: string;
  productImage: string;
  product_type?: string;
  productCode?: string;
  is_product_variant: boolean;
  discountRate: number;
}

export interface PaginatedResults {
  paginatedResults: ProductData[];
  totalPages: number;
  currentPage: number;
  pageSize: number;
  totalRecords: number;
}
export default function Search() {

  const [productFilter, setProductFilter] = useState(() => {
    if (typeof window !== 'undefined') {
      const storedFilter = sessionStorage.getItem('filterOnSearch');
      return storedFilter ? JSON.parse(storedFilter) : initialProductFilter;
    }
  });


  const [productGridData, setProductGridData] = useState<PaginatedResults | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const excludedFields = ['sortBy', 'pageSize', 'pageNumber'];
  const router = useRouter();
  const { category, subCategory, product } = router.query;

  function customizer(key: any) {
    if (excludedFields.includes(key)) {
      return true;
    }
    return undefined;
  }

  const filterApiPayload = (productFilter: ProductFilter) => {
    let payload: any = {};

    if (!isEqualWith(productFilter, initialProductFilter, customizer)) {
      Object.keys(productFilter)?.forEach((key) => {
        const filterKey = key as keyof ProductFilter;
        if (!isEqual(productFilter[filterKey], initialProductFilter[filterKey]) || excludedFields.includes(filterKey)) {
          payload[filterKey] = productFilter[filterKey];
        }
      });
    }
    else payload = {
      sortBy: productFilter.sortBy,
      pageSize: initialProductFilter.pageSize,
      pageNumber: initialProductFilter.pageNumber
    }

    return payload;
  }

  const filterOfProduct = (productFilter: ProductFilter) => {
    setProductGridData(null)
    setIsLoading(true);

    setTimeout(() => {
      const getValuefromSessionStorage = sessionStorage.getItem('filterOnSearch')
      const retrievedFilterObject = JSON.parse(getValuefromSessionStorage);
      const payload = filterApiPayload(retrievedFilterObject)

      filterOfProductApi(payload).then((res) => {
        setProductGridData(res.data)
      }).catch((err) => {
        setProductGridData(null)
      }).finally(() => {
        setIsLoading(false)
      })
    }, 100);
  }

  useEffect(() => {
    const serializedFilterObject = JSON.stringify(productFilter);
    sessionStorage.setItem('filterOnSearch', serializedFilterObject);
  }, [productFilter]);

  useEffect(() => {
    const storedFilter = sessionStorage.getItem('filterOnSearch');
    if (storedFilter) {
      const parsedFilter = JSON.parse(storedFilter);
      setProductFilter(parsedFilter);
    }
  }, []);


  useEffect(() => {
    const filter = { ...productFilter }
    if (category) {
      setProductFilter({
        ...productFilter,
        categoryName: [category as string],
      })
      filter.categoryName = [category as string]
    } else if (subCategory) {
      setProductFilter({
        ...productFilter,
        subCategoryName: [subCategory as string],
      })
      filter.subCategoryName = [subCategory as string]
    } else if (product) {
      setProductFilter({
        ...productFilter,
        productName: product as string,
      })
      filter.productName = product as string
    }
    filterOfProduct(filter)
  }, [product, subCategory, category])

  return (
    <>
      <Seo
        title="Search"
        description="Online Shopping for Women, Men, Kids Fashion & Lifestyle - TryMe"
        path="search"
      />
      <Divider />
      <Container>
        <Element name="grid" className="flex pb-16 pt-7 lg:pt-7 lg:pb-20">
          <div className="sticky hidden h-full lg:pt-4 shrink-0 ltr:pr-8 rtl:pl-8 xl:ltr:pr-16 xl:rtl:pl-16 lg:block w-80 xl:w-96 top-16">
            <ShopFilters productFilter={productFilter} setProductFilter={setProductFilter} filterOfProduct={filterOfProduct} isLoading={isLoading} />
          </div>
          <div className="w-full lg:pt-4 lg:ltr:-ml-4 lg:rtl:-mr-2 xl:ltr:-ml-8 xl:rtl:-mr-8 lg:-mt-1">
            <SearchTopBar productGridData={productGridData} productFilter={productFilter} setProductFilter={setProductFilter} filterOfProduct={filterOfProduct} isLoading={isLoading} />
            <ProductGrid filterApiPayload={filterApiPayload} productGridData={productGridData} isLoading={isLoading} productFilter={productFilter} setProductFilter={setProductFilter} />
          </div>
        </Element>
      </Container>
      <DownloadApps />
    </>
  );
}

Search.Layout = Layout;

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  const queryClient = new QueryClient();

  return {
    props: {
      dehydratedState: JSON.parse(JSON.stringify(dehydrate(queryClient))),
      ...(await serverSideTranslations(locale!, [
        'common',
        'forms',
        'menu',
        'footer',
      ])),
    },
    revalidate: 60,
  };
};
