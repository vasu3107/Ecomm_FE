import Container from '@components/ui/container';
import Image from '@components/ui/image';
import { siteSettings } from '@settings/site-settings';
import { useTranslation } from 'next-i18next';
import Link from 'next/link';

interface CopyrightProps {
  payment?: {
    id: string | number;
    path?: string;
    name: string;
    image: string;
    width: number;
    height: number;
  }[];
}
const year = new Date().getFullYear();
const Copyright: React.FC<CopyrightProps> = ({ payment }) => {
  const { t } = useTranslation('footer');
  return (
    <div className="pb-20 lg:pb-7">
      <Container>
        <div className="flex flex-col pt-6 text-center border-t md:flex-row md:justify-between border-border-three lg:pt-7">
          <p className="text-brand-dark text-sm leading-7 lg:leading-[27px] lg:text-15px">
            &copy;&nbsp;{t('text-copyright')} {year}&nbsp;
            <a
              className="transition-colors duration-200 ease-in-out text-brand-dark hover:text-brand"
              href={siteSettings.author.websiteUrl}
            >
              {siteSettings.author.name}
            </a>
            &nbsp; {t('text-all-rights-reserved')}
          </p>
            <div>
              <ul className="flex flex-wrap justify-center mx-auto sm:justify-start">
                {payment?.map((item) => (
                  <li
                    className="transition hover:opacity-80 last:ltr:mr-0 md:ltr:mr-5 md:mx-0 ltr:mr-4 last:rtl:ml-0 rtl:ml-4 md:rtl:ml-5"
                    key={`social-list--key${item.id}`}
                  >
                    <Link href={item.path ? item.path : ''}>
                      <a target="_blank" rel="noreferrer">
                        <Image
                          src={item.image}
                          alt={item.name}
                          height={item.height}
                          width={item.width}
                          className="transform scale-85 md:scale-100"
                        />
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
        </div>
      </Container>
    </div>
  );
};

export default Copyright;
