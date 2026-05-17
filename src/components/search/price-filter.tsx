import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'next-i18next';
import Heading from '@components/ui/heading';
import 'range-slider-input/dist/style.css';
import rangeSlider from 'range-slider-input';
import { ProductFilter } from 'src/pages/search';
import { maxPriceApi } from 'src/api/productApi';
import { useLoading } from '@components/checkout/checkout-context';

interface props {
  productFilter?: ProductFilter,
  setProductFilter?: Function,
  filterOfProduct?: Function | null,
}

export const PriceFilter = ({ productFilter, setProductFilter, filterOfProduct }: props) => {
  const { maxFilterPrice, setMaxFilterPrice } = useLoading();
  console.log(maxFilterPrice, "maxFilterPrice");

  useEffect(() => {
    maxPriceApi()
      .then((resp) => {
        setMaxFilterPrice(resp.data.maxPrice);
      });
  }, [setMaxFilterPrice]);

  useEffect(() => {
    if (maxFilterPrice && typeof window !== 'undefined') {
      sessionStorage.setItem('MaxPriceFilter', maxFilterPrice);
    }
  }, [maxFilterPrice]);

  const { t } = useTranslation('common');
  const rangeSliderRef = useRef(null);
  const [filterMinPrice, setFilterMinPrice] = useState(productFilter?.minPrice ?? 0);
  const [filterMaxPrice, setFilterMaxPrice] = useState(maxFilterPrice || productFilter?.maxPrice);
  let minPrice = 0, maxPrice = maxFilterPrice;

  useEffect(() => {
    if (rangeSliderRef.current && maxFilterPrice) {
      rangeSlider(rangeSliderRef.current, {
        min: 0,
        max: maxFilterPrice,
        value: [filterMinPrice, filterMaxPrice],
        rangeSlideDisabled: true,
        onThumbDragEnd: () => {
          setFilterMinPrice(minPrice);
          setFilterMaxPrice(maxPrice);
          if (setProductFilter) {
            setProductFilter({ ...productFilter, minPrice: minPrice, maxPrice: maxPrice });
            if (filterOfProduct) filterOfProduct({ ...productFilter, minPrice: minPrice, maxPrice: maxPrice });
          }
        },
        onInput: (value) => {
          minPrice = value[0];
          maxPrice = value[1];
        },
      });
    }
  }, [rangeSliderRef, maxFilterPrice, filterMinPrice, filterMaxPrice]);

  useEffect(() => {
    setFilterMinPrice(productFilter?.minPrice ?? 0);
    setFilterMaxPrice(productFilter?.maxPrice || maxFilterPrice);
  }, [productFilter?.minPrice, productFilter?.maxPrice, maxFilterPrice]);

  return (
    <div className="block mb-0 mt-0 filter-block">
      <Heading className="mb-2 -mt-1">{t('text-price')}</Heading>
      <div className="flex flex-col p-5 border rounded-md border-border-base">
        <div className="flex w-full justify-around mb-3">
          <input type="text" value={filterMinPrice} readOnly className="border border-gray-300 w-1/3 rounded-md px-3 py-1 text-center" />
          <input type="text" value={filterMaxPrice} readOnly className="border border-gray-300 w-1/3 rounded-md px-3 py-1 text-center" />
        </div>
        <div className="range-slider" ref={rangeSliderRef}></div>
      </div>
    </div>
  );
};
