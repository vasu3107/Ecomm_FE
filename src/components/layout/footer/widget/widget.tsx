import Container from '@components/ui/container';
import WidgetLink from './widget-link';
import WidgetAbout from './widget-about-us';
import WidgetSubscription from './widget-subscription';
import { footer } from '../data';

interface WidgetsProps {
  widgets: {
    id: number;
    widgetTitle: string;
    lists: any;
  }[];
}

const Widgets: React.FC<WidgetsProps> = ({ widgets }) => {
  const { social } = footer;
  return (
    <Container className="max-w-screen-lg mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-4 md:grid-cols-3 gap-2 pb-10 text-center sm:text-left">
        <WidgetAbout
          social={social}
          className="mb-4 border-b sm:border-b-0 border-border-three sm:mb-0"
        />
        {widgets?.map((widget) => (
          <WidgetLink
            key={`footer-widget--key${widget.id}`}
            data={widget}
            className="pb-3.5 sm:pb-0 about-us-padding"
          />
        ))}
      </div>
    </Container>
  );
};

export default Widgets;
