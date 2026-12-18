import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import Highcharts from 'highcharts';
import {
  HighchartsChart, HighchartsProvider, XAxis, YAxis, Title, Legend, LineSeries
} from 'react-jsx-highcharts';
import ExampleCode from '../utils/ExampleCode';
import code from './exampleCode';
import { createRandomData } from '../utils/data-helpers';

const AddSeries = () => {
  const [now] = useState(Date.now);
  const [series, setSeries] = useState(() => [{
    name: 'Profit',
    data: createRandomData(now, 1e8)
  }]);
  const seriesCounter = useRef(1);

  const handleAddSeries = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const newSeries = {
      name: `Series${++seriesCounter.current}`,
      data: createRandomData(now, 1e8)
    };
    setSeries(currentSeries => [...currentSeries, newSeries]);
  };

  const handleRemoveSeries = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const random = Math.random();
    setSeries(currentSeries => {
      const randomIndex = Math.floor(random * currentSeries.length);
      return currentSeries.filter((_, index) => index !== randomIndex);
    });
  };

  return (
    <div className="app">
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart>
          <Title>Dynamically add/remove series</Title>

          <Legend align="left">
            <Legend.Title>Legend</Legend.Title>
          </Legend>

          <XAxis type="datetime">
            <XAxis.Title>Time</XAxis.Title>
          </XAxis>

          <YAxis>
            <YAxis.Title>Price</YAxis.Title>
            {series.map(({ name, data }) => (
              <LineSeries key={name} name={name}  data={data} />
            ))}
          </YAxis>
        </HighchartsChart>
      </HighchartsProvider>
      <div className="btn-toolbar" role="toolbar">
        <button className="btn btn-primary" onClick={handleAddSeries}>Add line series</button>
        <button className="btn btn-danger" onClick={handleRemoveSeries}>Remove line series</button>
      </div>

      <ExampleCode name="AddSeries">{code}</ExampleCode>
    </div>
  );
};

export default AddSeries;
