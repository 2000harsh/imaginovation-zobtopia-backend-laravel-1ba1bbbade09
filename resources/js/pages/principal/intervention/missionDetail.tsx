import MissionDetailQuestionList from '@/components/assignMission/missionDetailQuestionList';
import AppLayout from '@/layouts/app-layout';
import Images from '@/themes';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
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

export default function missionDetail({ assignedMission }: { assignedMission: any }) {
    const page = usePage();
    const urlSegments = page.url.split('/');
    const groupId = urlSegments[4];

    console.log('assignedMission', assignedMission)
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Intervention', href: route('principal.intervention.index') },
        { title: 'Group Detail', href: route('principal.intervention.show', { id: groupId }) },
        { title: 'Mission Detail', href: route('principal.intervention.mission-detail', { group_id: groupId, mission_id: assignedMission?.id }) },
    ];
    const total = assignedMission?.group?.students?.length ?? 0;
    const completed = assignedMission?.group_mission_statestics?.length ?? 0;

    const currentDifficulty = assignedMission?.difficulty_level?.charAt(0).toUpperCase() + assignedMission?.difficulty_level?.slice(1);
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Mission Detail" />

            <div className="flex lg:flex-row flex-col rounded-3xl border-4 bg-white gap-4 p-4">
                <div className="relative flex lg:w-[48%] w-full">
                    <img src={assignedMission?.image ?? Images.tutorial} className="h-[350px] w-[500px] object-fill rounded-[15px]" />
                    <div>
                        {MissionDifficultyTab.filter((dif) => dif.difficulty === currentDifficulty).map((dif, index) => (
                            <div key={index} className="absolute top-5 right-22">
                                <span className={clsx('rounded-3xl border-2 p-2 px-4 text-white', dif.bgColor, dif.border)}>{dif.difficulty}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex lg:w-[48%] w-full flex-col lg:mt-0 mt-2">
                    <span>{assignedMission?.stage_name ?? ''}</span>
                    <span className="text-[24px] font-bold">{assignedMission?.mission_name ?? ''}</span>
                    <span className="text-[#767D89]">
                        {assignedMission?.mission_description ?? ''}
                    </span>

                    <div className="my-6 grid grid-cols-3 gap-4">
                        <div className="flex flex-col items-center rounded-[12px] border-1 bg-[#f0f0f5] p-4">
                            <span className="text-[16px] text-black">{assignedMission?.questions?.length ?? 0}</span>
                            <span className="text-[14px] text-[#666666]">{'Number of Tasks'}</span>
                        </div>

                        <div className="flex flex-col items-center rounded-[12px] border-1 bg-[#f0f0f5] p-4">
                            <span className="text-[16px] text-black">{assignedMission?.world_name ?? ''}</span>
                            <span className="text-[14px] text-[#666666]">{'Main Concept'}</span>
                        </div>

                        <div className="flex flex-col items-center rounded-[12px] border-1 bg-[#f0f0f5] p-4">
                            <span className="text-[16px] text-black">{assignedMission?.mission?.stage?.standard?.name ?? ''}</span>
                            <span className="text-[14px] text-[#666666]">{'Standard'}</span>
                        </div>
                    </div>

                    <div className="rounded-[12px] border-1 bg-[#f0f0f5] p-4">
                        <span className="mb-4 flex justify-center text-[#666666]">Student Completed by</span>
                        <div className="relative flex w-full justify-between gap-4">
                            <span>0</span>
                            <Progress
                                percent={(completed / total) * 100}
                                showInfo={false}
                                strokeColor="black"
                                trailColor="white"
                                strokeWidth={8}
                                className="rounded-full"
                            />
                            <div
                                className={clsx(
                                    'absolute top-[0px] rounded-full bg-black px-3 py-1 text-xs font-semibold text-white',
                                    completed === 0 ? 'left-[15px] -translate-x-0' : '-translate-x-1/2',
                                )}
                                style={completed !== 0 ? { left: `${(completed / total) * 100}%` } : {}}
                            >
                                {completed} Students
                            </div>
                            <span>{total}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="my-6">
                <MissionDetailQuestionList questions={assignedMission?.mission?.questions ?? []} />
            </div>
        </AppLayout>
    );
}
