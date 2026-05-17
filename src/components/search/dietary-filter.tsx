import React from 'react';
import { useDietaryQuery } from '@framework/dietary/get-all-dietary';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';

export const DietaryFilter = () => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { pathname, query } = router;
  const { data, isLoading, error } = useDietaryQuery({
    limit: 10,
  });
  const selectedDietary = React.useMemo(
    () => (query?.dietary ? (query.dietary as string).split(',') : []),
    [query?.dietary]
  );
  const [formState, setFormState] = React.useState<string[]>(selectedDietary);
  React.useEffect(() => {
    setFormState(selectedDietary);
  }, [selectedDietary]);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>{error.message}</p>;
  const items = data?.dietary?.data;

  return (
    <div className="block">
    </div>
  );
};
