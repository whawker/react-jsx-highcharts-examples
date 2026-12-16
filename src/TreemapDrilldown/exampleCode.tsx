export default `
import Highcharts from 'highcharts';
import 'highcharts/modules/heatmap';
import 'highcharts/modules/treemap';


const TreemapDrilldown = () => {
  const [treeData, setTreeData] = useState(null);

  useEffect(() => {
    fetch('https://gist.githubusercontent.com/whawker/809cae1781f25db5f3c2dd7cee93b017/raw/94ca755307ac5651686467b5fa1844659b5817a3/data.json')
      .then(res => {
        if (res.ok) {
          return res.json();
        }
        throw new Error('Network response was not ok.');
      })
      .then(json => {
        setTreeData(formatData(json));
      });
  }, []);

  if (!treeData) return null;

  const levels = [{
    level: 1,
    dataLabels: {
      enabled: true
    },
    borderWidth: 3
  }];
  const tooltipFormatter = function () {
    return \`\${this.key}: \${this.point.value}\`;
  };

  return (
    <div className="app">
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart>
          <Title>Global Mortality Rate 2012, per 100,000 population</Title>

          <Subtitle>Click points to drill down. Source: WHO.</Subtitle>

          <XAxis />

          <YAxis>
            <TreemapSeries
              data={treeData}
              allowDrillToNode
              layoutAlgorithm="squarified"
              animationLimit={1000}
              dataLabels={{ enabled: false }}
              levelIsConstant={false}
              levels={levels} />
          </YAxis>

          <Tooltip formatter={tooltipFormatter} />
        </HighchartsChart>
      </HighchartsProvider>
      <ExampleCode name="TreemapDrilldown">{code}</ExampleCode>
    </div>
  );
};
}`;
