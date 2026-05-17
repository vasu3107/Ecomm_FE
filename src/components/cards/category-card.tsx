import Link from '@components/ui/link';
import Image from '@components/ui/image';
import { LinkProps } from 'next/link';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { getDirection } from '@utils/get-direction';
import cn from 'classnames';
import { FC, useState } from 'react';
import { catalogImageBaseURL } from 'src/api/baseUrl';

interface Props {
  item: {
    id: number,
    sub_category_name: string,
    sub_category_image: string,
    sub_category_description: string
  };
  href: LinkProps['href'];
  className?: string;
}

const CategoryCard: FC<Props> = ({ item, href, className }) => {
  const { t } = useTranslation('common');
  const { sub_category_name, sub_category_image } = item ?? {};
  const { locale } = useRouter();
  const dir = getDirection(locale);
  const [imageError, setImageError] = useState(false);

  const getImageSrc = () => {
    const localImageUrl = "/assets/images/trymefashionhublogo.png";
    if (imageError === true || sub_category_image === null) {
      return localImageUrl;
    }
    return `${catalogImageBaseURL}${sub_category_image}`;
  };

  return (
    <Link
      href={href}
      className={cn('group block w-full text-center', className)}
    >
      <div className="flex max-w-[178px] max-h-[178px] mb-3.5 xl:mb-4 mx-auto rounded-full overflow-hidden bg-fill-thumbnail">
        <div
          className={`flex shrink-0 transition-all duration-700 w-full h-full transform scale-50 group-hover:scale-100 ${dir === 'rtl'
              ? 'translate-x-full group-hover:translate-x-0'
              : '-translate-x-full group-hover:translate-x-0'
            }`}
        >
          <Image
            src={getImageSrc()}
            alt={sub_category_name || t('text-card-thumbnail')}
            width={178}
            height={178}
            quality={100}
            onError={() => setImageError(true)}
            className="object-fill rounded-full"
          />
        </div>
        <div
          className={`flex shrink-0 transition-all duration-700 w-full h-full transform scale-100 group-hover:scale-50 ${dir === 'rtl'
              ? 'translate-x-full group-hover:translate-x-0'
              : '-translate-x-full group-hover:translate-x-0'
            }`}
        >
          <Image
            src={getImageSrc()}
            alt={sub_category_name || t('text-card-thumbnail')}
            width={178}
            height={178}
            quality={100}
            onError={() => setImageError(true)}
            className="object-fill rounded-full"
          />
        </div>
      </div>
      <h3 className="capitalize text-brand-dark text-sm sm:text-15px lg:text-base truncate">
        {sub_category_name}
      </h3>
    </Link>
  );
};

export default CategoryCard;
