import CommonMistake from '@/components/classProgress/commonMistake';
import MissionDetails from '@/components/classProgress/missionDetails';
import StudentProgress from '@/components/classProgress/studentProgress';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { Progress } from 'antd';
import clsx from 'clsx';

const MissionDifficultyTab = [
    {
        difficulty: 'Easy',
        bgColor: 'bg-[#11AB40]',
        border: 'border-[#6BE08F]',
    },
    {
        difficulty: 'Medium',
        bgColor: 'bg-[#1481DC]',
        border: 'border-[#70BEFF]',
    },
    {
        difficulty: 'Hard',
        bgColor: 'bg-[#F54957]',
        border: 'border-[#FF818B]',
    },
];

export default function missionDetail({ assignedMission, average_percentage, questions }: { assignedMission: any, average_percentage:any, questions:any }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Class Progress', href: route('teacher.class-progress.index') },
        {
            title: 'Mission Details',
            href: assignedMission?.id ? route('teacher.class-progress.show', { mission_id: assignedMission.id }) : '#',
        },
    ];

    const total = assignedMission?.group?.students?.length ?? 0;
    const completed = assignedMission?.group_mission_statestics?.length ?? 0;

    const formattedDate = new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    }).format(new Date(assignedMission.due_date));

    const [hours, minutes] = (assignedMission?.task_time?.split(':') ?? ['0', '0']).map(Number);

    const totalMinutes = hours * 60 + minutes;

    const currentDifficulty = assignedMission?.difficulty_level?.charAt(0).toUpperCase() + assignedMission?.difficulty_level?.slice(1);

    const renderEditOptions = () => {
        return (
            <div className="flex justify-end space-x-2 md:mt-0 mt-4">
                <Button variant="secondary" asChild>
                    <Link href={route('teacher.class-progress.show-task', { id: assignedMission.id })}> View Tasks </Link>
                </Button>

                <Button asChild>
                    <Link href={route('teacher.class-progress.edit', { id: assignedMission.id })}> Edit Mission </Link>
                </Button>
            </div>
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Mission Detail" />
            <div className="border-box relative mb-6 flex md:flex-row flex-col items-center justify-between gap-4 overflow-hidden rounded-3xl border-4 bg-white p-6">
                <h2 className="text-2xl font-semibold text-gray-800">Mission Details</h2>
                {renderEditOptions()}
            </div>

            <div className="flex lg:flex-row flex-col rounded-3xl border-4 bg-white p-6 gap-6">
                <div className="relative flex w-115 max-w-full rounded-2xl overflow-hidden">
                    <img src={assignedMission?.image ?? Images.tutorial} className="w-full h-full" />
                    {MissionDifficultyTab.filter((dif) => dif.difficulty === currentDifficulty).map((dif, index) => (
                        <div key={index} className="absolute top-3 right-3">
                            <span className={clsx('text-sm font-seachers rounded-full border-1 p-1 px-4 text-white h-7 min-w-19 flex justify-center items-center text-center', dif.bgColor, dif.border)}>{dif.difficulty}</span>
                        </div>
                    ))}                    
                </div>
                <div className="flex flex-1 flex-col lg:mt-0 mt-4">
                    <span className="text-sm font-medium font-teachers text-black leading-[1.375]">{assignedMission?.stage_name ?? ''}</span>
                    <span className="text-2xl font-bold text-black font-semibold leading-8 mb-2">{assignedMission?.mission_name ?? ''}</span>
                    <span className="font-teachers text-light text-base font-medium leading-6">
                        Learn the basics of multiplication with step-by-step tasks designed to build your confidence.
                    </span>

                    <div className="my-6 grid xl:grid-cols-3 grid-cols-2 gap-4">
                        <div className="flex flex-col items-center min-h-17 bg-[#F0F0F5] border-solid border-[#6666661F] border-t-1 border-r-2 border-b-2 border-l-1 rounded-xl py-3 px-4">
                            <span className="text-base font-medium font-teachers text-black leading-6 text-center">{assignedMission?.questions?.length ?? 0}</span>
                            <span className="text-sm text-gray font-teachers font-medium leading-5">{'Number of Tasks'}</span>
                        </div>

                        <div className="flex flex-col items-center min-h-17 bg-[#F0F0F5] border-solid border-[#6666661F] border-t-1 border-r-2 border-b-2 border-l-1 rounded-xl py-3 px-4">
                            <span className="text-base font-medium font-teachers text-black leading-6 text-center">{assignedMission?.world_name ?? ''}</span>
                            <span className="text-sm text-gray font-teachers font-medium leading-5">{'Main Concept'}</span>
                        </div>

                        <div className="flex flex-col items-center min-h-17 bg-[#F0F0F5] border-solid border-[#6666661F] border-t-1 border-r-2 border-b-2 border-l-1 rounded-xl py-3 px-4">
                            <span className="text-base font-medium font-teachers text-black leading-6 text-center">{assignedMission?.mission?.stage?.standard?.name ?? ''}</span>
                            <span className="text-sm text-gray font-teachers font-medium leading-5">{'Standard'}</span>
                        </div>
                    </div>

                    <div className="rounded-[12px] border-1 bg-[#f0f0f5] p-4">
                        <span className="flex justify-center text-gray text-base font-teachers leading-6 font-semibold mb-2 text-center">Mission Completed Status</span>
                        <div className="relative flex items-center w-full gap-2">
                            <span className="text-base font-teachers font-semibold text-black mt-1">{completed}</span>
                            <div className="flex-1">
                                <Progress
                                    percent={(completed / total) * 100}
                                    showInfo={false}
                                    strokeColor="black"
                                    trailColor="white"
                                    size={6} 
                                    className="rounded-full w-full progress-container"
                                />
                                <div
                                    className={clsx(
                                        'absolute top-0 rounded-full bg-black px-2 py-1 transition-all duration-300 ease-in-out min-w-max',
                                        completed === 0 ? 'left-0 -translate-x-full' : '-translate-x-full',
                                    )}
                                    style={completed !== 0 ? { left: `${(completed / total) * 100}%` } : {}}
                                >
                                    <span className="text-sm font-teachers font-semibold text-white text-center flex">
                                        {completed} Students
                                    </span>
                                </div>
                            </div>

                            <span className="text-base font-teachers leading-6 font-semibold text-black mt-1">{total}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-6 rounded-3xl border-4 bg-white p-4">
                <MissionDetails assignedMission={assignedMission} />
            </div>
            <div className="mt-6 flex flex-col rounded-3xl border-4 bg-white overflow-auto">
                <span className='font-semibold text-[1.375rem] my-4 px-4'>Student Progress</span>
                <StudentProgress assignedMission={assignedMission}/>
            </div>
            <div className="mt-6 flex rounded-3xl border-4 bg-white p-4">
                <CommonMistake maxPercentage={average_percentage} questions={questions} />
            </div>
        </AppLayout>
    );
}
