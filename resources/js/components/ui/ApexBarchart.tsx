import React from 'react'
import ApexCharts from 'react-apexcharts';

type ChartItem = {
  label: string;
  value: number;
};

const ApexBarchart = ({chartData} : {chartData: ChartItem[]}) => {
  console.log('chartData', chartData);
  const categories = chartData.map(item => item.label);
  const values = chartData.map(item => item.value);
  const series = [
    {
      name: 'Average Progress',
      data: values,
    },
  ];

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: 'bar',
      height: 350,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        borderRadius: 16,
        borderRadiusApplication: 'end',
        columnWidth: '52px',
        dataLabels: {
          position: 'top',
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: categories,
      labels: {
        style: {
          fontSize: '14px',
          colors: '#000',
        },
      },
    },
    yaxis: {
      min: 0,
      max: 100,
      labels: {
        formatter: (val) => `${val}%`,
      },
      title: {
        text: 'Avg Progress %',
        rotate: -90,
        style: {
          fontSize: '14px',
        },
      },
    },
    tooltip: {
      custom: ({ series, seriesIndex, dataPointIndex }) => {
        const name = categories[dataPointIndex];
        const value = series[seriesIndex][dataPointIndex];
        return `<div style="padding: 10px; text-align: center;">
          <strong>${name}</strong><br/>
          Average: ${value}%
        </div>`;
      },
    },
    colors: ['#6FB6F2'],
  };

  return (
    <div>
      <h2 className="text-[1.375rem] font-medium mb-5 text-center">Top Performing School</h2>
      <ApexCharts options={options} series={series} type="bar" height={350} />
    </div>
  )
}

export default ApexBarchart
