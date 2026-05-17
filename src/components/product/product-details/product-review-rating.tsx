import { useEffect, useState, type FC } from 'react';
import ReviewCard from '@components/cards/review-card';
import ReviewForm from '@components/common/form/review-form';
import { listOfReviewApi } from '../../../api/reviewApi';
import { getId, getToken } from '@utils/auth-check';
import { useRouter } from 'next/router';
import Pagination from '@components/ui/pagination';
import { GrNext, GrPrevious } from 'react-icons/gr';
import StarIcon from '@components/icons/star-icon';

const ProductReviewRating: FC = () => {
  const [data, setData] = useState([]);
  const checkToken = getToken();
  const router = useRouter();
  const Id = router.query.slug;
  const [currentPage, setCurrentPage] = useState(1);
  let [filterData, setDataValue] = useState();
  const [rating, setRating] = useState();
  const [editeddata, setEditeddata] = useState([]);

  const ReviewList = () => {
    const payload = {
      condition: {
        product_id: parseInt(Id),
      },
    };
    listOfReviewApi(payload).then((response) => {
      setRating(response?.data?.count);
      const ResponseData = response?.data?.listOfReview?.map((item) => {

        const newData = {
          authId: item?.auth_id,
          id: item?.id,
          rating: item?.rating,
          title: item?.review_title,
          description: item?.message,
          author: item?.user_name,
        };

        return newData;
      });

      setData(ResponseData);
    });
  };

  const ListOfReview = (item) => {
    if (item == true) {
      ReviewList();
    }
  };
  const countPerPage = 5;

  const updatePage = (p: any) => {
    setCurrentPage(p);
    const to = countPerPage * p;
    const from = to - countPerPage;
    setDataValue(data?.slice(from, to));
  };

  useEffect(() => {
    const newData = data?.slice(0, countPerPage);
    setDataValue(newData);
  }, [data]);

  useEffect(() => {
    ReviewList();
  }, []);

  const editedData = (data) => {
    setEditeddata(data)
  }

  return (
    <div className="grid grid-cols-12">
      <div className="pt-2 col-span-7">
        <div className="flex -mx-0.5 mb-3.5">
          <span className="font-bold"> Overall Rating :</span>
          {[...Array(5)].map((_, idx) => (
            <StarIcon
              key={idx}
              color={idx < rating ? '#F3B81F' : '#DFE6ED'}
              className="w-3.5 lg:w-4 h-3.5 lg:h-4 mx-1 mt-1"
            />
          ))}
        </div>
        {filterData?.map((item) => (
          <div
            key={item?.id}
            className="lg:flex  border-b border-border-base last:border-0 first:py-0 py-2 mb-2 last:mb-0"
          >
            <ReviewCard
              item={item}
              key={`review-key-${item.id}`}
              editData={editedData}
            />
          </div>
        ))}
        {data?.length == undefined && (
          <h1 className="text-brand-muted text-center lg:justify-center">
              No Reviews!
            </h1>
        )}
        
        {filterData?.length > 0 && (
          <div className="mt-5 ltr:text-right rtl:text-left">
            <Pagination
              current={currentPage}
              onChange={updatePage}
              pageSize={countPerPage}
              total={data?.length}
              prevIcon={<GrPrevious size={12} style={{ color: '#090B17' }} />}
              nextIcon={<GrNext size={12} style={{ color: '#090B17' }} />}
              className="order-table-pagination"
            />
          </div>
        )}
      </div>
      <div className="col-span-5">
        {checkToken && (
          <ReviewForm
            className="lg:w-[500px] xl:w-[540px] 2xl:w-[600px] 3xl:w-[730px] lg:ltr:pl-10 lg:rtl:pr-10 xl:ltr:pl-14 xl:rtl:pr-14 3xl:ltr:pl-20 3xl:rtl:pr-20 shrink-0 pt-10"
            listOfReview={ListOfReview}
editableData = {editeddata}

          />
        )}
      </div>
    </div>
  );
};

export default ProductReviewRating;
