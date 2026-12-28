export default `
const frameworks = {
  react:          { name: 'React',    color: '#61dafb' },
  angular:        { name: 'Angular',  color: '#dd1b16' },
  vue:            { name: 'Vue.js',   color: '#42b983' },
  'ember-source': { name: 'Ember.js', color: '#dd6a58' },
  preact:         { name: 'Preact',   color: '#673ab8' }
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
    </div>
  );
};

export default LoadingExample;`;
