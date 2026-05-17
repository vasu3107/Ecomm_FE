import Image from '@components/ui/image';
import Link from '@components/ui/link';
import { ROUTES } from '@utils/routes';
import { catalogImageBaseURL } from 'src/api/baseUrl';
import { FC, useState } from 'react';

type SearchProductProps = {
  item: {
    id: number,
    product_name: string,
    icon: string
  };
};

const SearchProduct: FC<SearchProductProps> = ({ item }) => {
  const [imageError, setImageError] = useState(false);

  const getImageSrc = () => {
    const localImageUrl = "/assets/images/trymefashionhublogo.png";
    if (imageError === true || item?.icon === null) {
      return localImageUrl;
    }
    return `${catalogImageBaseURL}${item?.icon}`;
  };

  return (
    <Link
      href={`${ROUTES.PRODUCT}/${item?.id}`}
      className="flex items-center justify-start w-full h-auto group"
    >
      <div className="relative flex w-12 h-12 overflow-hidden rounded-md cursor-pointer shrink-0 ltr:mr-4 rtl:ml-4">
        <Image
          src={getImageSrc()}
          width={48}
          height={48}
          loading="eager"
          onError={() => setImageError(true)}
          alt={item.product_name || 'Product Image'}
          className="object-cover bg-fill-thumbnail"
        />
      </div>
      <div className="flex flex-col w-full overflow-hidden">
        <h3 className="truncate text-brand-dark text-15px">{item.product_name}</h3>
      </div>
    </Link>
  );
};

export default SearchProduct;
