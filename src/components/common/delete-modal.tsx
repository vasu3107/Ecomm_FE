import CloseButton from '@components/ui/close-button';
import Heading from '@components/ui/heading';
import { useTranslation } from 'next-i18next';
import { useModalAction, useModalState } from './modal/modal.context';
import { deleteAddressApi } from '../../api/addressApi';
const DeleteModal = () => {
  const { t } = useTranslation();
  const { data } = useModalState();

  const DeleteAddress = () => {
    deleteAddressApi(data).then((response) => {
      console.log(response, 'response');
    });
  };

  const onDeleteClick = () => {
    DeleteAddress();
  };

  const { closeModal } = useModalAction();
  return (
    <>
      {' '}
      <div className="w-full md:w-[600px] lg:w-[900px] xl:w-[1000px] mx-auto p-5 sm:p-8 bg-brand-light rounded-md">
        <CloseButton onClick={closeModal} />
        <Heading variant="title" className="mb-8 -mt-1.5">
          Are you sure you want to remove this record ?
        </Heading>
        <div className="flex gap-2 justify-end mt-4 mb-2">
          <button
            type="button"
            className="btn bg-brand w-36 h-10 border rounded-lg text-white"
            data-bs-dismiss="modal"
            onClick={closeModal}
          >
            Close
          </button>
          <button
            type="button"
            className="btn w-sm btn-danger bg-red-400 w-36 h-10 border rounded-lg text-white"
            id="delete-record"
            onClick={onDeleteClick}
          >
            Yes, Delete It!
          </button>
        </div>
      </div>
    </>
  );
};

export default DeleteModal;
