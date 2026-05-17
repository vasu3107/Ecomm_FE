import { type FC, useState } from 'react';
import Modal from '@components/common/modal/modal';
import Heading from '@components/ui/heading';
import CloseButton from '@components/ui/close-button';
import { catalogImageBaseURL } from 'src/api/baseUrl';

export const ProductSizeChart = ({ sizeChartImage }: { sizeChartImage: string | undefined }) => {
    const [openModal, setOpenModal] = useState(false);
    const [imgSrc, setImgSrc] = useState(sizeChartImage ? `${catalogImageBaseURL}${sizeChartImage}` : "");

    const onOpenClick = () => {
        setOpenModal(true);
    };

    const onCloseClick = () => {
        setOpenModal(false);
    };

    const handleImageError = () => {
        setImgSrc("https://discussions.apple.com/content/attachment/660042040");
    };

    return (
        <>
            <a className="font-medium text-blue-600 dark:text-blue-500 hover:underline cursor-pointer" onClick={onOpenClick}>
                View Size Chart
            </a>
            <Modal open={openModal} onClose={onCloseClick}>
                <div className="w-full md:w-[400px] lg:w-[500px] xl:w-[500px] mx-auto sm:p-0 bg-brand-light rounded-md">
                    <CloseButton onClick={onCloseClick}  />
                    <Heading variant="title" className="mb-2 -mt-1.5 p-2 pb-0">
                        Size Chart Details
                    </Heading>
                    <div className="flex flex-col lg:flex-row items-center gap-4">
                        <div className="items-center">
                            <img
                                src={imgSrc}
                                alt="Size Chart Illustration"
                                className="w-full h-auto rounded-md"
                                onError={handleImageError}
                            />
                        </div>
                    </div>
                </div>
            </Modal>
        </>
    );
};
