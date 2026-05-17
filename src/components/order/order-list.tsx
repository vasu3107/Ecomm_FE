import OrderTable from '@components/order/order-table';

export default function OrderLists() {
  return (
    <div className="w-full max-w-[1300px] mx-auto">
      <div className="flex flex-wrap">
        <div className="lg:w-[35%] w-full"></div>
        <div className="lg:w-[65%] w-full">
          <div className="p-4 md:px-12 md:py-8 border border-solid border-border-base rounded">
            <OrderTable />
          </div>
        </div>
      </div>
    </div>
  );
}
