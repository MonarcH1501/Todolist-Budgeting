import React from 'react';
import { Pie } from '@ant-design/plots';

const WeeklySpendChart = () => {
  const [data, setData] = React.useState([]);

  React.useEffect(() => {
    setTimeout(() => {
      setData([
        { type: 'Makanan', value: 27 },
        { type: 'Transport', value: 25 },
        { type: 'Hiburan', value: 18 },
        { type: 'Tagihan', value: 15 },
        { type: 'Orang Tua', value: 10 },
        { type: 'Lainnya', value: 5 },
      ]);
    }, 1000);
  }, []);

  const config = {
    data,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    label: {
      type: 'inner',
      offset: '-30%',
      content: '{value}',
      style: {
        fontSize: 14,
        textAlign: 'center',
        fontWeight: 'bold',
      },
    },
    legend: {
      position: 'right',
    },
    padding: [20, 80, 20, 20], // top, right, bottom, left
    height: 300,
    interactions: [{ type: 'element-active' }],
  };

  return (
    <div style={{ height: '100%', width: '100%' }}>
      <Pie {...config} />
    </div>
  );
};

export default WeeklySpendChart;
