import Layout from '@components/layout/layout';
import OrderTable from '@components/order/order-table';

export default function OrdersTablePage() {
  return (
    <div className="pt-4">
        <OrderTable />
    </div>
  );
}

OrdersTablePage.Layout = Layout;
