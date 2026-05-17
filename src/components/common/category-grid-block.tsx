import dynamic from 'next/dynamic';
import CategoryCard from '@components/cards/category-card';
import SectionHeader from '@components/common/section-header';
import CategoryCardLoader from '@components/ui/loaders/category-card-loader';
import { ROUTES } from '@utils/routes';
import { SwiperSlide } from 'swiper/react';
import useWindowSize from '@utils/use-window-size';
import { FC, useEffect, useState } from 'react';
import { listOfSubCategoryApi } from 'src/api/productApi';
const Carousel = dynamic(() => import('@components/ui/carousel/carousel'), {
  ssr: false,
});

interface CategoriesProps {
  className?: string;
}
const breakpoints = {
  '1640': {
    slidesPerView: 9,
    spaceBetween: 24,
  },
  '1280': {
    slidesPerView: 7,
    spaceBetween: 20,
  },
  '1024': {
    slidesPerView: 6,
    spaceBetween: 20,
  },
  '768': {
    slidesPerView: 5,
    spaceBetween: 15,
  },
  '530': {
    slidesPerView: 4,
    spaceBetween: 15,
  },
  '0': {
    slidesPerView: 3,
    spaceBetween: 15,
  },
};
interface SubCategoryData {
  id: number,
  sub_category_name: string,
  sub_category_image: string,
  sub_category_description: string
}

const CategoryGridBlock: FC<CategoriesProps> = ({
  className = 'md:pt-3 lg:pt-0 3xl:pb-2 mb-12 sm:mb-14 md:mb-16 xl:mb-24 2xl:mb-16',
}) => {
  const { width } = useWindowSize();

  const [subCategoryData, setSubCategoryData] = useState<SubCategoryData[]|null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const subCategoryList = () => {
    listOfSubCategoryApi().then((response) => {
      setSubCategoryData(response?.data);
    }).catch((err)=>{
      setSubCategoryData(null);
    }).finally(()=>{
      setIsLoading(false);
    });
  };

  useEffect(() => {
    setIsLoading(true);
    subCategoryList();
  }, []);

  return (
    <div className={className}>
      <SectionHeader
        sectionHeading="text-what-food-you-love"
        sectionSubHeading="text-favorite-different-categories"
        headingPosition="center"
      />
      <Carousel
        autoplay={false}
        breakpoints={breakpoints}
        buttonGroupClassName="-mt-5 md:-mt-4 lg:-mt-5"
      >
        {(isLoading && !subCategoryData) || !subCategoryData
          ? Array.from({ length: 16 }).map((_, idx) => (
              <SwiperSlide key={`category--key-${idx}`}>
                <CategoryCardLoader uniqueKey={`category-card-${idx}`} />
              </SwiperSlide>
            ))
          : subCategoryData.map((subCategory) => (
              <SwiperSlide key={`category--key-${subCategory.id}`}>
                <CategoryCard
                  item={subCategory}
                  href={{
                    pathname: ROUTES.SEARCH,
                    query: { subCategory: subCategory.sub_category_name },
                  }}
                />
              </SwiperSlide>
            ))}
      </Carousel>
    </div>
  );
};

export default CategoryGridBlock;
