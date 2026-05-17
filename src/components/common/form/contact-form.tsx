import Input from '@components/ui/form/input';
import Button from '@components/ui/button';
import TextArea from '@components/ui/form/text-area';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import Heading from '@components/ui/heading';
import { supportApi } from 'src/api/commanApi';
import { toast } from 'react-toastify';
import { useWindowSize } from 'react-use';

interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormValues>();
  const { width } = useWindowSize();

  function onSubmit(values: ContactFormValues) {
    let data = {
      contact_name: values.name,
      contact_email: values.email,
      contact_no: values.phone,
      message: values.message
    }
    supportApi(data)
      .then((resp) => {
        toast.success(resp?.message, {
          position: width! > 768 ? 'bottom-right' : 'top-right',
          autoClose: 1500,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      })
      .catch((error) => {
        toast.error(error?.message, {
          position: width! > 768 ? 'bottom-right' : 'top-right',
          autoClose: 1500,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      })
    reset();
  }

  const { t } = useTranslation();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Heading variant="heading" className="mb-3 lg:mb-4 xl:mb-5">
        {t('text-contact-us')}
      </Heading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="col-span-1 md:col-span-1">
          <Input
            variant="solid"
            label="forms:label-name-required"
            placeholder="forms:placeholder-name"
            {...register('name', { required: 'forms:name-required' })}
            error={errors.name?.message}
          />
        </div>
        <div className="col-span-1 md:col-span-1">
          <Input
            type="email"
            variant="solid"
            label="forms:label-email-required"
            placeholder="forms:placeholder-email"
            {...register('email', {
              required: 'forms:email-required',
              pattern: {
                value:
                  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                message: 'forms:email-error',
              },
            })}
            error={errors.email?.message}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="col-span-1 md:col-span-1">
          <Input
            variant="solid"
            type="text"
            label="forms:label-contact-phone"
            placeholder="forms:placeholder-phone"
            {...register('phone', { required: 'forms:phone-required' })}
            maxLength={10}
            onKeyPress={(e) => {
              if (e.key === '-' || e.key === '+' || (e.key >= 'a' && e.key <= 'z') || (e.key >= 'A' && e.key <= 'Z')) {
                e.preventDefault();
              }
            }}
            error={errors.phone?.message}
          />
        </div>
        <div className="col-span-1 md:col-span-1">
          <TextArea
            variant="solid"
            label="forms:label-message"
            {...register('message', { required: 'Message is required' })}
            placeholder="forms:placeholder-briefly-describe"
            error={errors.message?.message}
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button variant="formButton" className="w-full lg:w-auto" type="submit">
          {t('common:button-send-message')}
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
