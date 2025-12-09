import Layout from '../components/Layout/Layout';
import Timer from '../components/Timer/Timer';

const TimerOnly = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] py-12">
        <Timer />
      </div>
    </Layout>
  );
};

export default TimerOnly;
