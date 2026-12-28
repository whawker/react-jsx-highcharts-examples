import { useEffect, useState } from 'react';
import {
  HighchartsChart,
  HighchartsProvider,
  Title,
  Subtitle,
  XAxis,
  YAxis,
  LineSeries,
  Legend,
  Tooltip,
  Loading
} from 'react-jsx-highcharts';
import Highcharts from 'highcharts';
import { mapValues } from 'es-toolkit';
import ExampleCode from '../utils/ExampleCode';
import code from './exampleCode';

Highcharts.setOptions({
  lang: { thousandsSep: ',' }
});

const YEAR_MS = 60 * 60 * 24 * 365 * 1000;

const isWeekDay = ({ day }) => {
  const dayOfWeek = new Date(day).getDay();
  return dayOfWeek > 0 && dayOfWeek < 6;
};

const toDataSeries = ({ day, downloads }) => [
  new Date(day).getTime(),
  downloads
];

const delay = (start, ms) => {
  return res => {
    // Exaggerate network loading time
    return new Promise(resolve => {
      const now = Date.now();
      const delay = now - start < ms ? start + ms - now : 0;
      window.setTimeout(() => {
        resolve(res);
      }, delay);
    });
  };
};

const escapePackageName = name => {
  if (name.charAt(0) === '@' && name.indexOf('/') !== -1) {
    return '@' + encodeURIComponent(name.slice(1));
  }
  return name;
};

const npmApiDownloadsRange = (period, packages) => {
  const now = Date.now();
  return fetch(
    `https://api.npmjs.org/downloads/range/${period}/${packages.map(escapePackageName).join(',')}`
  )
    .then(delay(now, 3000)) // Delay at least 3 seconds
    .then(res => {
      if (res.ok) {
        return res.json();
      }
      throw new Error('Network response was not ok.');
    })
    .then(res => {
      return mapValues(res, pkg => {
        return pkg.downloads.filter(isWeekDay).map(toDataSeries);
      });
    });
};

const frameworks = {
  react: { name: 'React', color: '#61dafb' },
  vue: { name: 'Vue.js', color: '#42b983' },
  preact: { name: 'Preact', color: '#673ab8' },
  svelte: { name: 'Svelte', color: '#ff3e00' },
  lit: { name: 'Lit', color: '#324fff' }
};

const plotOptions = {
  line: {
    marker: {
      enabled: false
    }
  }
};

const LoadingExample = () => {
  const [npmPackages] = useState(Object.keys(frameworks));
  const [downloads, setDownloads] = useState(
    Object.keys(frameworks).reduce((res, name) => {
      res[name] = [];
      return res;
    }, {})
  );
  const [loaded, setLoaded] = useState(false);
  const now = new Date().setHours(0, 0, 0, 0);

  useEffect(() => {
    npmApiDownloadsRange('last-year', npmPackages).then(downloads => {
      setDownloads(downloads);
      setLoaded(true);
    });
  }, [npmPackages]);

  const renderSeries = pkgName => (
    <LineSeries
      {...frameworks[pkgName]}
      data={downloads[pkgName]}
      key={pkgName}
    />
  );

  return (
    <div className="app">
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart plotOptions={plotOptions}>
          <Title>Display "Fetching data..." Until Async Task Completes</Title>

          <Subtitle>
            NPM Download Stats of Selected Front End Frameworks. Source:
            api.npmjs.org
          </Subtitle>

          <Loading isLoading={!loaded}>Fetching data...</Loading>

          <Legend layout="vertical" align="right" verticalAlign="middle" />

          <Tooltip shared />

          <XAxis type="datetime" min={now - YEAR_MS} max={now}>
            <XAxis.Title>Date</XAxis.Title>
          </XAxis>

          <YAxis min={1000} type="logarithmic">
            <YAxis.Title>Number of downloads</YAxis.Title>
            {npmPackages.map(renderSeries)}
          </YAxis>
        </HighchartsChart>
      </HighchartsProvider>
      <ExampleCode name="Loading">{code}</ExampleCode>
    </div>
  );
};

export default LoadingExample;
