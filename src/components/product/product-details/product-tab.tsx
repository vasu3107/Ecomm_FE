import { useEffect, useState } from 'react';
import { Tab } from '@headlessui/react';
import ProductReviewRating from './product-review-rating';
import { useLoading } from '@components/checkout/checkout-context';
import { availableCartApi } from 'src/api/cartApi';
import { toast } from 'react-toastify';

function classNames(...classes: any) {
  return classes.filter(Boolean).join(' ');
}
interface porps{
  discription:string
}

if (typeof window !== 'undefined') {
  var id = sessionStorage.getItem('id');
}

if (typeof window !== 'undefined') {
  var token = sessionStorage.getItem('CartToken');
}

export default function ProductDetailsTab({ discription }: porps) {
  let [tabHeading] = useState({
    Product_Details: '',
    Review_Rating: '',
  });
  let {setCount} = useLoading();

  const fetchCount = () => {
    var userToken = sessionStorage.getItem('token');
    let data;
    if (userToken) {
      data = {
        customer_id: parseInt(id)
      };
    } else {
      data = {
        cart_token: token
      };
    }
    availableCartApi(data)
      .then((resp) => {
        setCount(resp.data.totalQuantity)
      })
      .catch((err) => {
        toast.error(err)
      })
  }

  useEffect(() => {
    fetchCount();
  }, [])

  return (
    <div className="w-full xl:px-2 py-11 lg:py-14 xl:py-6 sm:px-0">
      <Tab.Group>
        <Tab.List className="block border-b border-border-base">
          {Object.keys(tabHeading).map((item) => (
            <Tab
              key={item}
              className={({ selected }) =>
                classNames(
                  'relative inline-block transition-all text-15px lg:text-17px leading-5 text-brand-dark focus:outline-none pb-3 lg:pb-5 hover:text-brand ltr:mr-8 rtl:ml-8',
                  selected
                    ? 'font-semibold after:absolute after:w-full after:h-0.5 after:bottom-0 after:translate-y-[1px] after:ltr:left-0 after:rtl:right-0 after:bg-brand'
                    : ''
                )
              }
            >
              {item.split('_').join(' ')}
            </Tab>
          ))}
        </Tab.List>
        <Tab.Panels className="mt-1">
          <Tab.Panel className="lg:flex">
            <div className="text-sm sm:text-15px text-brand-muted leading-[2em] space-y-4 lg:space-y-5 xl:space-y-7">
            <div dangerouslySetInnerHTML={{ __html: discription }} />
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <ProductReviewRating />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
}
