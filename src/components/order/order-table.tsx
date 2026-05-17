import { Table } from '@components/ui/table';
import { useEffect, useState } from 'react';
import Pagination from '@components/ui/pagination';
import ActionsButton from '@components/ui/action-button';
import dayjs from 'dayjs';
import { GrNext, GrPrevious } from 'react-icons/gr';
import { listOfOrderApi } from '../../api/checkoutApi';
import ComponentLoader from '@components/ui/loaders/component-loader';

const formatDate = (dateString) => {
  const parsedDate = dayjs(dateString);
  return parsedDate.format('DD-MM-YYYY');
};

export const Status: React.FC<{ item?: any }> = ({ item }) => {
  return (
    <span>
      <span
        className="bullet"
      />
      {item?.order_status}
    </span>
  );
};

export const DateFormat: React.FC<{ item?: any }> = ({ item }) => {
  return (
    <span>
      <span
        className="bullet"
      />
      {formatDate(item?.order_date)}
    </span>
  );
};

const columns = [
  {
    title: 'Order Number',
    dataIndex: 'order_number',
    key: 'order_number',
    className: 'id-cell',
    width: 140,
  },
  {
    title: 'Order Date',
    key: 'order_date',
    width: 140,
    render: function dateFormat(item: any) {
      return <DateFormat item={item} />;
    },
  },
  {
    title: 'Status',
    key: 'order_status',
    width: 145,
    render: function status(item: any) {
      return <Status item={item} />;
    },
  },
  {
    title: 'Tracking No.',
    dataIndex: 'tracking_no',
    key: 'tracking_no',
    width: 140,
    render: function trackingNoRender(tracking_no: any) {
      return tracking_no ? tracking_no : '---';
    },
  },
  {
    title: 'Total Price',
    dataIndex: 'total_amount',

    key: 'total_amount',
    width: 130,
    render: function totalPrice(totalAmount: any) {
      return `A$${totalAmount}`;
    },
  },
  {
    dataIndex: '',
    key: 'operations',
    width: 80,
    render: function actionsButton(item: any) {
      return <ActionsButton item={item} />;
    },
    className: 'operations-cell',
  },
];

const OrderTable: React.FC<{ orders?: any }> = ({ orders }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [value, setValue] = useState('');
  const countPerPage = 5;
  const [orderData, setOrderData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  let [filterData, setDataValue] = useState();

  const OrderList = () => {
    setIsLoading(true);
    const payload = {
      "sortOrder": {
        "id": -1
      }
    };
    listOfOrderApi(payload).then((response) => {
      setOrderData(response?.data);
    }).catch((err) => {
      return err;
    }).finally(() => {
      setIsLoading(false);
    });
  };

  useEffect(() => {
    const newData = orderData?.slice(0, countPerPage);
    setDataValue(newData);
  }, [orderData]);

  useEffect(() => {
    OrderList();
  }, []);

  const updatePage = (p: any) => {
    setCurrentPage(p);
    const to = countPerPage * p;
    const from = to - countPerPage;
    setDataValue(orderData.slice(from, to));
  };

  return (
    <>
      {isLoading && <ComponentLoader />}
      <div className="items-center mb-5 md:flex md:justify-between sm:mb-10">
        <h2 className="mb-4 text-sm font-semibold md:text-xl text-brand-dark md:mb-0">
          My order list
        </h2>
      </div>
      {orderData?.length > 0 ? (
        <div className="order-list-table-wraper">
          <Table
            className="order-list-table"
            columns={columns}
            data={filterData}
            rowKey="id"
            scroll={{ x: 750 }}
          />
        </div>
      ) : (
        <div className="text-brand-muted text-sm leading-7 text-center">
          No data Found!
        </div>
      )}
      {!value.trim() && (
        <div className="mt-5 ltr:text-right rtl:text-left">
          <Pagination
            current={currentPage}
            onChange={updatePage}
            pageSize={countPerPage}
            total={orderData?.length}
            prevIcon={<GrPrevious size={12} style={{ color: '#090B17' }} />}
            nextIcon={<GrNext size={12} style={{ color: '#090B17' }} />}
            className="order-table-pagination"
          />
        </div>
      )}
    </>
  );
};

export default OrderTable;
