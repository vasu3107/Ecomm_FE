
import { useTranslation } from 'next-i18next';
import { useModalAction } from '@components/common/modal/modal.context';
import { useUI } from '@contexts/ui.context';

interface DeliveryProps {
  className?: string;
}
const Delivery: React.FC<DeliveryProps> = ({ className }) => {
  const { t } = useTranslation('common');
  const { isAuthorized } = useUI();
  const { openModal } = useModalAction();
  return (
    <></>
  );
};

export default Delivery;
