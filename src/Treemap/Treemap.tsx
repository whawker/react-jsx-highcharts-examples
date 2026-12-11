import Highcharts from 'highcharts';
import 'highcharts/modules/heatmap';
import 'highcharts/modules/treemap';
import {
  HighchartsChart,
  HighchartsProvider,
  Title,
  XAxis,
  YAxis,
  TreemapSeries,
  Legend
} from 'react-jsx-highcharts';
import ExampleCode from '../utils/ExampleCode';
import code from './exampleCode';

const colorAxis = {
  minColor: '#FFFFFF',
  maxColor: Highcharts.getOptions().colors[0]
};

const treemapData = [
  { name: 'A', value: 6, colorValue: 1 },
  { name: 'B', value: 6, colorValue: 2 },
  { name: 'C', value: 4, colorValue: 3 },
  { name: 'D', value: 3, colorValue: 4 },
  { name: 'E', value: 2, colorValue: 5 },
  { name: 'F', value: 2, colorValue: 6 },
  { name: 'G', value: 1, colorValue: 7 }
];

const Treemap = () => (
  <div className="app">
    <HighchartsProvider Highcharts={Highcharts}>
      <HighchartsChart colorAxis={colorAxis}>
        <Title>Highcharts Treemap</Title>

        <Legend />

        <XAxis />

        <YAxis>
          <TreemapSeries
            name="Tree"
            data={treemapData}
            layoutAlgorithm="squarified"
          />
        </YAxis>
      </HighchartsChart>
    </HighchartsProvider>
    <ExampleCode name="Treemap">{code}</ExampleCode>
  </div>
);

export default Treemap;
