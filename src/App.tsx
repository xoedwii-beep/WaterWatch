import { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Overview } from './components/dashboard/Overview';
import { AreasView } from './components/dashboard/AreasView';
import { AnalyticsView } from './components/dashboard/AnalyticsView';
import { LeaksView } from './components/dashboard/LeaksView';
import { CommunityView } from './components/dashboard/CommunityView';
import { ForecastView } from './components/dashboard/ForecastView';

export default function App() {
  const [activeTab, setActiveTab] = useState('Overview');

  const renderView = () => {
    switch (activeTab) {
      case 'Overview':
        return <Overview />;
      case 'Areas':
        return <AreasView />;
      case 'Analytics':
        return <AnalyticsView />;
      case 'Leaks':
        return <LeaksView />;
      case 'Forecast':
        return <ForecastView />;
      case 'Community':
        return <CommunityView />;
      default:
        return <Overview />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderView()}
    </Layout>
  );
}
