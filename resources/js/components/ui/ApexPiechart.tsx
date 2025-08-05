import React from 'react'
import ApexCharts from 'react-apexcharts';

const ApexPiechart = () => {

    const series = [40, 35, 25];

    const options: ApexCharts.ApexOptions = {
        chart: {
          type: 'pie',
        },
        labels: ['High', 'Average', 'Low'],
        colors: ['#28a745', '#ffc107', '#dc3545'], // black, dark gray, light gray
        dataLabels: {
          enabled: true,
          style: {
            fontSize: '18px',
            fontWeight: 'bold',
            colors: ['#fff', '#fff', '#fff'],
          },
          formatter: function (val: number) {
            return `${val.toFixed(0)}%`;
          },
        },
        legend: {
          show: false, // we'll build a custom legend
        },
      };

  return (
    <div className="">
    <h2 className="text-[1.375rem] font-medium mb-5 text-center">School Performance</h2>
    <div className=" p-2 mb-4">
      <ApexCharts options={options} series={series} type="pie" height={300} />
    </div>
    <div className="flex justify-between  p-2 text-sm font-medium">
      <div className="flex items-center gap-1">
        <span className="w-3 h-3 bg-[#28a745] rounded-full inline-block"></span> High
      </div>
      <div className="flex items-center gap-1">
        <span className="w-3 h-3 bg-[#ffc107] rounded-full inline-block"></span> Average
      </div>
      <div className="flex items-center gap-1">
        <span className="w-3 h-3 bg-[#dc3545] rounded-full inline-block"></span> Low
      </div>
    </div>
  </div>
  )
}

export default ApexPiechart
