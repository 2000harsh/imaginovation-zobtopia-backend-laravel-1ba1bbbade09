import { useEffect, useState } from 'react';
import ApexCharts from 'react-apexcharts';
import axios from 'axios';
import ChartHeader from './chartHeader';

const ProgressClass = ({ grades }: any) => {
    const [chartData, setChartData] = useState({
        categories: [],
        series: [
            {
                name: 'Average Progress',
                data: [],
            },
        ],
    });

    const [filters, setFilters] = useState({
        start_date: '',
        end_date: '',
        grade_id: [] as number[],
    });

    useEffect(() => {
        fetchMissionData();
    }, []);

    const fetchMissionData = async (params = filters) => {
        try {
            const response = await axios.get(route('teacher.class-progress.graph'), {
                params: {
                    start_date: params.start_date,
                    end_date: params.end_date,
                    grade_id: params.grade_id,
                },
            });

            const missions = response.data.missions;

            setChartData({
                categories: missions?.map((m: any) => m.mission_name),
                series: [
                    {
                        name: 'Average Progress',
                        data: missions?.map((m: any) => m.average_score),
                    },
                ],
            });
        } catch (error) {
            console.error('Error fetching mission progress data:', error);
        }
    };

    const handleFilterChange = (updatedFilters: any) => {
        setFilters(updatedFilters);
        fetchMissionData(updatedFilters);
    };

    const options: ApexCharts.ApexOptions = {
        chart: {
            type: 'bar',
            height: 350,
            toolbar: { show: false },
        },
        plotOptions: {
            bar: {
                borderRadius: 0,
                borderRadiusApplication: 'end',
                columnWidth: '60%',
                dataLabels: {
                    position: 'top',
                },
            },
        },
        dataLabels: {
            enabled: false,
        },
        xaxis: {
            categories: chartData.categories,
            labels: {
                style: {
                    fontSize: '14px',
                    colors: '#000',
                },
            },
            title: {
                text: 'Recently Assigned Mission',
                style: {
                    fontSize: '14px',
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
                text: 'Class Average',
                rotate: -90,
                style: {
                    fontSize: '14px',
                },
            },
        },
        tooltip: {
            custom: ({ series, seriesIndex, dataPointIndex }) => {
                const value = series[seriesIndex][dataPointIndex];
                const name = chartData.categories[dataPointIndex];
                return `<div style="padding: 10px; text-align: center;">
                    <strong>${name}</strong><br/>
                    Average: ${value}%
                </div>`;
            },
        },
        colors: ['#666666'],
    };

    return (
        <div className='px-2'>
            <div className='flex justify-between'>
                <div></div>
                <div className='flex w-full justify-end'>
                    <ChartHeader grades={grades} onFilterChange={handleFilterChange} />
                </div>
            </div>
            <h2 className="mb-4 text-center text-[1.375rem] font-medium text-[#050506]">Class Performance</h2>
            <ApexCharts options={options} series={chartData.series} type="bar" height={350} />
        </div>
    );
};

export default ProgressClass;
