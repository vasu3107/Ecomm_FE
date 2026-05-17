import Map from '@components/ui/map';

const ContactMap = () => {
  return (
    <Map
      lat={-33.8185012}
      lng={151.0104755}
      height={'420px'}
      zoom={15}
      showInfoWindow={true}
    />
  );
};

export default ContactMap;
