import React from 'react'
import ApexCharts from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';



const ApexStackedchart = ({ gradePerformance }: { gradePerformance: any[] }) => {
  const gradeNames = (gradePerformance || []).map(g => g.grade_name);
  const needSupportData = (gradePerformance || []).map(g => g.needs_support);
  const developingData = (gradePerformance || []).map(g => g.developing);
  const proficientData = (gradePerformance || []).map(g => g.proficient);
  const series = [
    {
      name: 'Need Support',
      data: needSupportData
    },
    {
      name: 'Developing',
      data: developingData
    },
    {
      name: 'Proficient',
      data: proficientData
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      height: 350,
      stacked: true,
      toolbar: {
        show: false
      },
      zoom: {
        enabled: true
      }
    },
    colors: ['#F54957','#FFD352','#11AB40'],
    responsive: [{
      breakpoint: 480,
      options: {
        plotOptions : {
          bar: {
            columnWidth: 25,
          },
        },
        legend: {
          position: 'bottom',
          offsetX: -10,
          offsetY: 0
        }
      }
    }],
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 0,
        columnWidth: 65,
        dataLabels: {
        position: 'top',
      }
      }
    },
    dataLabels: {
    enabled: false 
  },
    xaxis: {
      type:'category',
      categories: gradeNames,
    },
    yaxis: {
      title: {
              text: 'Percentage of Students',
              rotate: -90,
              style: {
                fontSize: '15px',
                fontWeight: '500',
              },
              
            },
            min: 0,
    max: 100,
    tickAmount: 5,
    },
    legend: {
      show: true,            
      position: 'bottom',
      markers: {
          size: 6,
          shape: 'circle',
      },
      labels: {
        colors: '#333',       
        useSeriesColors: false
      },
      itemMargin: {
        vertical: 5,
      }
    },
    tooltip: {
            custom: ({ series, seriesIndex, dataPointIndex, w }) => {
              const seriesName = w.globals.seriesNames[seriesIndex];
              const value = series[seriesIndex][dataPointIndex];
              return `<div style="padding: 10px; text-align: center;">
                <strong>${seriesName}</strong><br/>
                <div style="color: red;">${value}%</div>
              </div>`;
            },
          },
    fill: {
      opacity: 1
    }
  };

  return (
     <div id="chart">
        <h2 className="font-medium text-[1.375rem] mb-4 flex justify-center">Grade Level Performance</h2>
      <ApexCharts options={options} series={series} type="bar" height={350} />
    </div>
  )
}

export default ApexStackedchart;
