import { useEffect, useRef, useState } from 'react';
import Highcharts from 'highcharts';
import {
  HighchartsChart,
  Chart,
  HighchartsProvider,
  XAxis,
  YAxis,
  Title,
  Legend,
  LineSeries
} from 'react-jsx-highcharts';
import ExampleCode from '../utils/ExampleCode';
import code from './exampleCode';
import { createRandomData, addDataPoint } from '../utils/data-helpers';

const LiveUpdate = () => {
  const [data, setData] = useState(() => {
    const now = Date.now();
    return {
      data1: createRandomData(now),
      data2: createRandomData(now)
    };
  });
  const [liveUpdate, setLiveUpdate] = useState(false);
  const intervalRef = useRef(null);

  const updateLiveData = () => {
    setData(({ data1, data2 }) => ({
      data1: addDataPoint(data1),
      data2: addDataPoint(data2)
    }));
  };

  const handleStartLiveUpdate = e => {
    e && e.preventDefault();
    intervalRef.current = window.setInterval(updateLiveData, 1000);
    setLiveUpdate(true);
  };

  const handleStopLiveUpdate = e => {
    e.preventDefault();
    window.clearInterval(intervalRef.current);
    setLiveUpdate(false);
  };

  useEffect(() => {
    handleStartLiveUpdate();
    return () => window.clearInterval(intervalRef.current);
  }, []);

  const { data1, data2 } = data;

  return (
    <div className="app">
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart>
          <Chart />

          <Title>Dynamically updating data</Title>

          <Legend>
            <Legend.Title>Legend</Legend.Title>
          </Legend>

          <XAxis type="datetime">
            <XAxis.Title>Time</XAxis.Title>
          </XAxis>

          <YAxis>
            <YAxis.Title>Pressure (m)</YAxis.Title>
            <LineSeries name="Sensor 1" data={data1} />
            <LineSeries name="Sensor 2" data={data2} />
          </YAxis>
        </HighchartsChart>
      </HighchartsProvider>
      <div>
        {!liveUpdate && (
          <button className="btn btn-success" onClick={handleStartLiveUpdate}>
            Live update
          </button>
        )}
        {liveUpdate && (
          <button className="btn btn-danger" onClick={handleStopLiveUpdate}>
            Stop update
          </button>
        )}
      </div>

      <ExampleCode name="LiveUpdate">{code}</ExampleCode>
    </div>
  );
};

export default LiveUpdate;
