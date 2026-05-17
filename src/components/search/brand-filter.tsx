import { useBrandsQuery } from '@framework/brand/get-all-brands';
import { useRouter } from 'next/router';
import React from 'react';
import { useTranslation } from 'next-i18next';

export const BrandFilter = () => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { pathname, query } = router;
  const { data, isLoading, error } = useBrandsQuery({
    limit: 10,
  });
  const selectedBrands = React.useMemo(
    () => (query?.brand ? (query.brand as string).split(',') : []),
    [query?.brand]
  );
  const [formState, setFormState] = React.useState<string[]>(selectedBrands);
  React.useEffect(() => {
    setFormState(selectedBrands);
  }, [selectedBrands]);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>{error.message}</p>;

  const items = data?.brands?.data;

  return (
    <div className="block">
    </div>
  );
};
