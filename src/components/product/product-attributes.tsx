import cn from 'classnames';
import React, { Fragment, useEffect, useState } from 'react';

interface Props {
  className?: string;
  variations: any[];
  selectedVariants: any;
  setSelectedVariants: (variant: any) => void;
}
interface Variant {
  id: number;
  price: number;
  color: string;
  size: string;
  quantity: number;
  variant_description: string;
}
const ProductAttributes: React.FC<Props> = ({
  className = 'mb-2 pt-0.5',
  variations,
  selectedVariants,
  setSelectedVariants,
}) => {
  const [availableSizes, setAvailableSizes] = useState<string[]>([]);

  function extractUniqueOptions(variations: Variant[], key: keyof Variant): string[] {
    const uniqueOptions: { [option: string]: Variant } = {};
    variations.forEach(variant => {
      const option = variant[key];
      if (!uniqueOptions[option] && variant.quantity > 0) {
        uniqueOptions[option] = variant;
      }
    });
    return Object.keys(uniqueOptions);
  }

  const uniqueColors = extractUniqueOptions(variations, 'color');

  useEffect(() => {
    if (selectedVariants?.color) {
      const filteredVariants = variations.filter(
        variant => variant.color === selectedVariants.color && variant.quantity > 0
      );
      const availableSizes = filteredVariants.map(variant => variant.size);

      setAvailableSizes(availableSizes);

      // Check if the selected size is still available for the new color
      if (!availableSizes.includes(selectedVariants.size)) {
        // If not, clear the selection or select the first available size
        setSelectedVariants(filteredVariants[0] || null);
      }
    }
  }, [selectedVariants?.color, variations, setSelectedVariants]);


  const toggleAttribute = (variant: any) => {
    const selectedVariant = variations.find(
      v => v.color === variant.color && v.size === variant.size
    );
    if (
      selectedVariants &&
      selectedVariants.color === variant.color &&
      selectedVariants.size === variant.size
    ) {
      // setSelectedVariants(null);
      return
    } else {
      setSelectedVariants(selectedVariant ?? variant);
    }
  };

  useEffect(() => {
    if (variations.length > 0) {
      const initialVariant = variations.find(variant => variant.quantity > 0);
      setSelectedVariants(initialVariant);
    }
  }, [variations, setSelectedVariants]);

  return (
    <div className={cn(className)}>
      <h4 className="mb-3 font-normal capitalize text-15px text-brand-dark text-opacity-70">Color:</h4>
      <ul className="flex flex-wrap ltr:-mr-2 rtl:-ml-2">
        {uniqueColors.map((color, index) => (
          <Fragment key={index}>
            <li className="mr-2 mb-2">
              <button
                className={cn(
                  'cursor-pointer rounded border h-9 md:h-10 p-1 ltr:mr-2 rtl:ml-2 flex justify-center items-center font-medium text-sm md:text-15px text-brand-dark transition duration-200 ease-in-out hover:text-brand hover:border-brand px-3',
                  {
                    'border-brand text-brand': selectedVariants?.color === color,
                  }
                )}
                onClick={() => toggleAttribute({ color, size: selectedVariants?.size })}
                disabled={selectedVariants?.color === color}
              >
                {color}
              </button>
            </li>
          </Fragment>
        ))}
      </ul>

      <h4 className="mb-3 font-normal capitalize text-15px text-brand-dark text-opacity-70">Size:</h4>
      <ul className="flex flex-wrap ltr:-mr-2 rtl:-ml-2">
        {availableSizes.map((size, index) => (
          <Fragment key={index}>
            <li className="mr-2 mb-2">
              <button
                className={cn(
                  'cursor-pointer rounded border h-9 md:h-10 p-1 ltr:mr-2 rtl:ml-2 flex justify-center items-center font-medium text-sm md:text-15px text-brand-dark transition duration-200 ease-in-out hover:text-brand hover:border-brand px-3',
                  {
                    'border-brand text-brand': selectedVariants?.size === size,
                  }
                )}
                onClick={() => toggleAttribute({ color: selectedVariants?.color, size })}
                disabled={selectedVariants?.size === size}
              >
                {size}
              </button>
            </li>
          </Fragment>
        ))}
      </ul>
    </div>
  );
};

export default ProductAttributes;
